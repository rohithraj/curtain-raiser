"""District (by Zomato) Gmail email parser.

Parses District movie booking confirmation emails ("It's Showtime! ..."),
auto-skips invoices, dining bills, and non-movie events (e.g., 5K runs, concerts),
and normalizes into the unified `RawTransaction` schema.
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
    m = re.search(r"₹\s*([\d,]+\.?\d*)|Rs\.?\s*([\d,]+\.?\d*)", text)
    if not m:
        return 0.0
    val = m.group(1) or m.group(2)
    return float(val.replace(",", ""))


def _normalize_tier(raw_tier: str) -> str:
    t = raw_tier.strip().upper()
    mapping = {
        "CC": "CLASSIC",
        "CL": "CLASSIC",
        "CLASSIC": "CLASSIC",
        "RE": "RECLINER",
        "RECLINER": "RECLINER",
        "GOLD": "GOLD",
        "PLATINUM": "PLATINUM",
        "ROYAL": "ROYAL",
        "PRIME": "PRIME",
        "EXECUTIVE": "EXECUTIVE",
    }
    return mapping.get(t, t or "STANDARD")


def _parse_seats(seat_line: str) -> Tuple[str, List[SeatInfo]]:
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


def _parse_district_dt(dt_str: str) -> Tuple[str, str, str]:
    """Parse 'Sunday, 24 May 2026 | 8:10 PM' or 'Sat, 14 February 2026 | 7:45 PM'."""
    left, right = [x.strip() for x in dt_str.split("|", 1)]
    left_no_day = re.sub(r"^[A-Za-z]+,\s*", "", left)
    for fmt in ("%d %B %Y %I:%M %p", "%d %b %Y %I:%M %p"):
        try:
            dt = datetime.strptime(f"{left_no_day} {right.upper()}", fmt)
            return dt.strftime("%Y-%m-%d"), dt.strftime("%H:%M"), dt.strftime("%I:%M %p")
        except ValueError:
            continue
    raise ValueError(f"Unrecognized District date/time: {dt_str}")


def _parse_booking_dt(raw: str) -> Optional[str]:
    clean = re.sub(r"^Booking Date\s*:\s*", "", raw, flags=re.I).strip()
    clean = re.sub(r"^[A-Za-z]+,\s*", "", clean)
    for fmt in ("%d %B %Y, %I:%M %p", "%d %b %Y, %I:%M %p"):
        try:
            dt = datetime.strptime(clean.upper(), fmt)
            return dt.strftime("%Y-%m-%dT%H:%M:00")
        except ValueError:
            continue
    return None


class DistrictParser(BaseTicketParser):
    source_name = "district"

    def parse_messages(self, raw_text: str, year_filter: Optional[int] = None) -> List[RawTransaction]:
        parts = [p for p in re.split(r"(?=--- Message \d+ ---)", raw_text) if p.strip()]
        seen_ids = set()
        results: List[RawTransaction] = []

        for part in parts:
            header_lines = part.strip().splitlines()[:6]
            subject = ""
            for hl in header_lines:
                if hl.startswith("Subject:"):
                    subject = hl.split(":", 1)[1].strip()

            # Only movie ticket confirmations ("It’s Showtime! ... Your movie tickets for ...")
            if "movie tickets for" not in subject.lower():
                continue

            body = "\n".join(part.strip().splitlines()[5:])
            ext = _HTMLTextExtractor()
            ext.feed(body)
            lines = ext.get_lines()

            booking_id = None
            order_id = None
            movie_title = None
            censor = None
            lang_hint = None
            fmt = "2D"
            show_date = ""
            show_time_24 = ""
            show_time_disp = ""
            booking_dt_iso = None
            cinema = ""
            screen = ""
            seat_tier = "STANDARD"
            seats: List[SeatInfo] = []
            ticket_amount = 0.0
            ticket_count = 0
            convenience_fee = 0.0
            discount = 0.0
            amount_paid = 0.0
            payment_type = "Credit Card"

            for i, line in enumerate(lines):
                if line.startswith("Booking Date :"):
                    booking_dt_iso = _parse_booking_dt(line)
                elif line.startswith("Order ID :"):
                    order_id = line.split(":", 1)[1].strip()
                    if i + 2 < len(lines):
                        movie_title = lines[i + 1].strip()
                        meta_line = lines[i + 2].strip()
                        # e.g., "(UA7+) | English | 2D"
                        segs = [s.strip() for s in meta_line.split("|")]
                        if segs:
                            censor = segs[0].strip("()")
                        if len(segs) >= 2:
                            lang_hint = segs[1].strip()
                        if len(segs) >= 3:
                            fmt = segs[2].strip().upper()
                elif line == "Booking ID" and i + 1 < len(lines):
                    booking_id = lines[i + 1].strip()
                elif line == "Date & Time" and i + 1 < len(lines):
                    show_date, show_time_24, show_time_disp = _parse_district_dt(lines[i + 1])
                elif line == "Theatre" and i + 1 < len(lines):
                    cinema = lines[i + 1].strip()
                elif line == "Screen" and i + 1 < len(lines):
                    screen = lines[i + 1].strip()
                elif line == "Seats" and i + 1 < len(lines):
                    seat_tier, seats = _parse_seats(lines[i + 1])
                    ticket_count = len(seats)
                elif line == "Tickets" and i + 1 < len(lines):
                    ticket_amount = _parse_money(lines[i + 1])
                elif line == "Taxes & Fees" and i + 1 < len(lines):
                    convenience_fee = _parse_money(lines[i + 1])
                elif line == "Total Amount Paid" and i + 1 < len(lines):
                    amount_paid = _parse_money(lines[i + 1])
                elif line.startswith("-₹") or line.startswith("-Rs"):
                    discount += _parse_money(line)
                elif line == "Payment" and i + 1 < len(lines):
                    pay_line = lines[i + 1]
                    if "credit card" in pay_line.lower():
                        payment_type = "Credit Card"
                    elif "debit card" in pay_line.lower():
                        payment_type = "Debit Card"
                    elif "upi" in pay_line.lower():
                        payment_type = "UPI"
                    else:
                        payment_type = pay_line[:30]

            if not booking_id or booking_id in seen_ids or not movie_title:
                continue
            if year_filter is not None and not show_date.startswith(f"{year_filter}-"):
                continue

            seen_ids.add(booking_id)
            results.append(
                RawTransaction(
                    source=self.source_name,
                    booking_id=booking_id,
                    confirmation_no=order_id,
                    movie_title_raw=movie_title,
                    movie_title=movie_title,
                    censor_rating=censor,
                    format=fmt,
                    language_hint=lang_hint,
                    show_date=show_date,
                    show_time=show_time_24,
                    show_time_display=show_time_disp,
                    booking_datetime=booking_dt_iso,
                    cinema=cinema,
                    screen=screen,
                    city="Hyderabad",
                    seat_tier=seat_tier,
                    seats=seats,
                    ticket_count=ticket_count or len(seats),
                    ticket_amount=ticket_amount,
                    convenience_fee=convenience_fee,
                    offer_processing_fee=0.0,
                    other_items_amount=0.0,
                    other_items_desc=None,
                    discount=round(discount, 2),
                    amount_paid=amount_paid,
                    payment_type=payment_type,
                )
            )

        results.sort(key=lambda t: (t.show_date, t.show_time))
        return results
