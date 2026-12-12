"""BookMyShow Gmail email parser (V1).

Parses BookMyShow booking confirmation emails, deduplicates identical Booking IDs,
filters out non-movie live events / notifications, and normalizes fields into
the unified `RawTransaction` schema.
"""

from __future__ import annotations
import re
from datetime import datetime
from html.parser import HTMLParser
from typing import List, Optional, Tuple

from schema import BaseTicketParser, RawTransaction, SeatInfo


class _HTMLTextExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self._skip = False
        self._chunks: List[str] = []

    def handle_starttag(self, tag: str, attrs) -> None:
        if tag in ("style", "script"):
            self._skip = True

    def handle_endtag(self, tag: str) -> None:
        if tag in ("style", "script"):
            self._skip = False
        if tag in ("tr", "p", "div", "br", "li", "td", "th"):
            self._chunks.append("\n")

    def handle_data(self, data: str) -> None:
        if not self._skip:
            txt = data.strip()
            if txt:
                self._chunks.append(txt + " ")

    def get_lines(self) -> List[str]:
        raw = "".join(self._chunks)
        return [re.sub(r"\s+", " ", line).strip() for line in raw.splitlines() if line.strip()]


def _parse_money(text: str) -> float:
    m = re.search(r"Rs\.?\s*([\d,]+\.?\d*)|₹\s*([\d,]+\.?\d*)", text)
    if not m:
        return 0.0
    val = m.group(1) or m.group(2)
    return float(val.replace(",", ""))


def _parse_movie_title(raw_title: str) -> Tuple[str, Optional[str], str, Optional[str]]:
    """Extract clean movie title, censor rating, format, and language hint."""
    title = raw_title.strip()
    censor = None
    fmt = "2D"
    lang_hint = None

    # Extract censor rating e.g., (UA16+), (UA13+), (A), (U)
    m_censor = re.search(r"\((UA\d+\+|U/A|UA|U|A)\)\s*$", title)
    if m_censor:
        censor = m_censor.group(1)
        title = title[:m_censor.start()].strip()

    # Extract format e.g., (DOLBY CINEMA 2D), (IMAX 3D), (4DX), (3D)
    m_fmt = re.search(r"\(((?:DOLBY CINEMA|IMAX|4DX|ICE|SCREENX|MX4D|PXE|EPIQ)?\s*(?:2D|3D|4DX|IMAX))\)", title, re.I)
    if m_fmt:
        fmt = m_fmt.group(1).upper().strip()
        title = (title[:m_fmt.start()] + title[m_fmt.end():]).strip()

    # Extract language hint e.g., (Telugu), (Hindi), (English)
    m_lang = re.search(r"\((Telugu|Hindi|English|Tamil|Malayalam|Kannada)\)", title, re.I)
    if m_lang:
        lang_hint = m_lang.group(1).capitalize()
        title = (title[:m_lang.start()] + title[m_lang.end():]).strip()

    title = re.sub(r"\s+", " ", title).strip()
    return title, censor, fmt, lang_hint


def _normalize_tier(raw_tier: str) -> str:
    t = raw_tier.strip().upper()
    mapping = {
        "CC": "CLASSIC",
        "CL": "CLASSIC",
        "CLASSIC": "CLASSIC",
        "GOLD": "GOLD",
        "PLATINUM": "PLATINUM",
        "RECLINER": "RECLINER",
        "ROYAL": "ROYAL",
        "EXECUTIVE": "EXECUTIVE",
        "SILVER": "SILVER",
        "SOFA": "RECLINER",
        "LOUNGER": "RECLINER",
        "PRIME": "PRIME",
    }
    return mapping.get(t, t or "STANDARD")


def _parse_seats(seat_line: str) -> Tuple[str, List[SeatInfo]]:
    """Parse BookMyShow seat strings like 'GOLD - E29, E28, E27, E26' or 'CC-H6,H5,H7'."""
    if "-" in seat_line:
        tier_raw, seats_part = seat_line.split("-", 1)
    else:
        tier_raw, seats_part = "STANDARD", seat_line
    tier = _normalize_tier(tier_raw)
    seats: List[SeatInfo] = []
    for token in re.split(r"[,\s]+", seats_part.strip()):
        token = token.strip()
        if not token:
            continue
        m = re.match(r"^([A-Za-z]+)(\d+)$", token)
        if m:
            seats.append(SeatInfo(raw=token.upper(), tier=tier, row=m.group(1).upper(), number=int(m.group(2))))
    return tier, seats


def _parse_date_time(time_str: str, date_str: str) -> Tuple[str, str, str]:
    """Convert ('04:35pm', 'Sun, 25 Jan, 2026') -> ('2026-01-25', '16:35', '04:35 PM')."""
    t_clean = time_str.replace("|", "").strip().upper()
    d_clean = re.sub(r"^[A-Za-z]+,\s*", "", date_str.strip())
    dt = datetime.strptime(f"{d_clean} {t_clean}", "%d %b, %Y %I:%M%p")
    return dt.strftime("%Y-%m-%d"), dt.strftime("%H:%M"), dt.strftime("%I:%M %p")


class BookMyShowParser(BaseTicketParser):
    source_name = "bookmyshow"

    def parse_messages(self, raw_text: str, year_filter: Optional[int] = None) -> List[RawTransaction]:
        parts = [p for p in re.split(r"(?=--- Message \d+ ---)", raw_text) if p.strip()]
        seen_ids = set()
        results: List[RawTransaction] = []
        skipped_non_movies: List[dict] = []

        for part in parts:
            header_lines = part.strip().splitlines()[:6]
            subject = ""
            for hl in header_lines:
                if hl.startswith("Subject:"):
                    subject = hl.split(":", 1)[1].strip()

            # Movie confirmations from BMS always have Subject: "Your Tickets"
            # Live events use "Booking Confirmation For ...", invoices use "Here's your invoice..."
            if subject.lower() != "your tickets":
                skipped_non_movies.append({"subject": subject})
                continue

            body = "\n".join(part.strip().splitlines()[5:])
            poster_match = re.search(r"https://in\.bmscdn\.com/events/moviecard/[A-Za-z0-9_-]+\.jpg", body)
            poster_url = poster_match.group(0) if poster_match else None

            extractor = _HTMLTextExtractor()
            extractor.feed(body)
            lines = extractor.get_lines()

            # Locate Booking ID
            booking_id = None
            id_idx = -1
            for i, line in enumerate(lines):
                m = re.match(r"Booking ID\s+([A-Z0-9]+)", line)
                if m:
                    booking_id = m.group(1)
                    id_idx = i
                    break

            if not booking_id or booking_id in seen_ids:
                continue

            # Movie ticket layout right after Booking ID:
            # id_idx+1: Movie title (with format & censor)
            # id_idx+2: Time e.g. "04:35pm |"
            # id_idx+3: Date e.g. "Sun, 25 Jan, 2026"
            # id_idx+4: Cinema (with Screen/Audi in parens)
            # id_idx+5: City
            # id_idx+6: Seats e.g. "GOLD - E29, E28"
            # id_idx+7: Screen e.g. "SCREEN 1"
            raw_title = lines[id_idx + 1]
            show_time_raw = lines[id_idx + 2]
            show_date_raw = lines[id_idx + 3]
            cinema_raw = lines[id_idx + 4]
            city_raw = lines[id_idx + 5]
            seats_raw = lines[id_idx + 6]
            screen_raw = lines[id_idx + 7]

            show_date, show_time_24, show_time_disp = _parse_date_time(show_time_raw, show_date_raw)
            if year_filter is not None and not show_date.startswith(f"{year_filter}-"):
                continue

            seen_ids.add(booking_id)

            clean_title, censor, fmt, lang_hint = _parse_movie_title(raw_title)
            cinema_clean = re.sub(r"\s*\((?:SCREEN|AUDI)\s*[^)]+\)\s*$", "", cinema_raw, flags=re.I).strip()
            city_clean = city_raw.split(",")[0].strip()
            seat_tier, seats = _parse_seats(seats_raw)

            # Financial breakdown
            ticket_amount = 0.0
            ticket_count = len(seats)
            convenience_fee = 0.0
            offer_fee = 0.0
            other_items_amt = 0.0
            other_items_desc = None
            discount = 0.0
            amount_paid = 0.0
            booking_dt_iso = None
            payment_type = "Unknown"
            confirmation_no = None

            for idx, line in enumerate(lines):
                if line == "OTHER ITEMS" and idx + 1 < len(lines):
                    nxt = lines[idx + 1]
                    if nxt.startswith("Rs."):
                        other_items_amt = _parse_money(nxt)
                    elif nxt != "QTY":
                        other_items_desc = nxt
                elif line == "Quantity" and idx + 2 < len(lines):
                    ticket_amount = _parse_money(lines[idx + 1])
                    m_q = re.search(r"(\d+)\s*ticket", lines[idx + 2], re.I)
                    if m_q:
                        ticket_count = int(m_q.group(1))
                elif line == "Convenience fees":
                    # Find next Rs. amount after Integrated GST line
                    for k in range(idx + 1, min(idx + 6, len(lines))):
                        if lines[k].startswith("Rs."):
                            convenience_fee = _parse_money(lines[k])
                            break
                elif line == "Offer Processing Fee":
                    for k in range(idx + 1, min(idx + 6, len(lines))):
                        if lines[k].startswith("Rs."):
                            offer_fee = _parse_money(lines[k])
                            break
                elif line == "DISCOUNT" and idx + 1 < len(lines):
                    discount = _parse_money(lines[idx + 1])
                elif line == "AMOUNT PAID" and idx + 1 < len(lines):
                    amount_paid = _parse_money(lines[idx + 1])
                elif line == "Booking Date & Time" and idx + 2 < len(lines):
                    try:
                        bd, bt, _ = _parse_date_time(lines[idx + 2], lines[idx + 1].replace("|", "").strip())
                        booking_dt_iso = f"{bd}T{bt}:00"
                    except Exception:
                        booking_dt_iso = None
                elif line == "Payment Type" and idx + 1 < len(lines):
                    payment_type = lines[idx + 1]
                elif line == "Confirmation#" and idx + 1 < len(lines):
                    confirmation_no = lines[idx + 1]

            # Account for small unlabelled BMS fees (e.g., offer processing fee / GST rounding when omitted in summary)
            computed = round(ticket_amount + convenience_fee + offer_fee + other_items_amt - discount, 2)
            diff = round(amount_paid - computed, 2)
            if diff > 0.5 and offer_fee == 0.0:
                offer_fee = diff

            results.append(
                RawTransaction(
                    source=self.source_name,
                    booking_id=booking_id,
                    confirmation_no=confirmation_no,
                    movie_title_raw=raw_title,
                    movie_title=clean_title,
                    censor_rating=censor,
                    format=fmt,
                    language_hint=lang_hint,
                    show_date=show_date,
                    show_time=show_time_24,
                    show_time_display=show_time_disp,
                    booking_datetime=booking_dt_iso,
                    cinema=cinema_clean,
                    screen=screen_raw,
                    city=city_clean,
                    seat_tier=seat_tier,
                    seats=seats,
                    ticket_count=ticket_count,
                    ticket_amount=ticket_amount,
                    convenience_fee=convenience_fee,
                    offer_processing_fee=offer_fee,
                    other_items_amount=other_items_amt,
                    other_items_desc=other_items_desc,
                    discount=discount,
                    amount_paid=amount_paid,
                    payment_type=payment_type,
                    poster_url=poster_url,
                )
            )

        results.sort(key=lambda t: (t.show_date, t.show_time))
        return results
