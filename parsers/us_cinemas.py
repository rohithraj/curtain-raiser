"""United States cinema Gmail booking confirmation parsers.

Supports major US ticketing platforms and theatre chains:
- Fandango (`fandango`)
- AMC Theatres / AMC Stubs A-List (`amc`)
- Regal Cinemas / Regal Unlimited (`regal`)
- Cinemark / Movie Club (`cinemark`)
- Atom Tickets (`atom`)
- Alamo Drafthouse (`alamo`)
"""

from __future__ import annotations

import re
from datetime import datetime
from typing import List, Optional

from schema import BaseTicketParser, RawTransaction, SeatInfo


US_DATE_PATTERNS = [
    "%B %d, %Y",
    "%b %d, %Y",
    "%A, %B %d, %Y",
    "%a, %B %d, %Y",
    "%A, %b %d, %Y",
    "%a, %b %d, %Y",
    "%B %d %Y",
    "%b %d %Y",
    "%m/%d/%Y",
    "%Y-%m-%d",
]

US_DATE_REGEX = re.compile(
    r"("
    r"(?:(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*,\s*)?"
    r"(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)"
    r"\s+\d{1,2},?\s+20\d{2}"
    r"|\d{1,2}/\d{1,2}/20\d{2}"
    r"|20\d{2}-\d{2}-\d{2}"
    r")",
    re.I,
)


def _parse_us_date(text: str) -> Optional[str]:
    clean = re.sub(r"\s+", " ", text.strip()).replace("Sept ", "Sep ").replace("Sept.", "Sep")
    clean = re.sub(r"\b(Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\.", r"\1", clean)
    for fmt in US_DATE_PATTERNS:
        try:
            return datetime.strptime(clean, fmt).strftime("%Y-%m-%d")
        except ValueError:
            continue
    return None


def _parse_us_time(text: str) -> tuple[str, str]:
    m = re.search(r"\b(\d{1,2}:\d{2})\s*(AM|PM|a\.m\.|p\.m\.)\b", text, re.I)
    if not m:
        return "19:00", "07:00 PM"
    ampm = "AM" if m.group(2).lower().startswith("a") else "PM"
    raw = f"{m.group(1)} {ampm}"
    try:
        dt = datetime.strptime(raw, "%I:%M %p")
        return dt.strftime("%H:%M"), dt.strftime("%I:%M %p")
    except ValueError:
        return "19:00", raw


def _parse_us_seats(raw_seats: str, default_tier: str = "RESERVED") -> List[SeatInfo]:
    text = raw_seats.upper()
    if re.search(r"\b(?:GENERAL\s+ADMISSION|UNRESERVED|OPEN\s+SEATING)\b", text):
        return []
    seats: List[SeatInfo] = []
    seen: set[str] = set()
    # Handle "Row G, Seat 8" / "Row G Seat 12"
    for row, num_str in re.findall(r"ROW\s*([A-Z]{1,2})\s*[,:-]?\s*(?:SEAT\s*)?(\d{1,2})\b", text):
        num = int(num_str)
        raw = f"{row}{num}"
        if raw not in seen:
            seen.add(raw)
            seats.append(SeatInfo(raw=raw, tier=default_tier, row=row, number=num))
    if seats:
        return seats
    # Handle compact "G8, G9" / "F-12"
    for row, num_str in re.findall(r"\b([A-Z]{1,2})[- ]?(\d{1,2})\b", text):
        if row in {"AM", "PM", "PG", "NC", "UA", "ID", "ST", "RD", "ND", "TH"}:
            continue
        num = int(num_str)
        raw = f"{row}{num}"
        if raw not in seen:
            seen.add(raw)
            seats.append(SeatInfo(raw=raw, tier=default_tier, row=row, number=num))
    return seats


class GenericUSCinemaParser(BaseTicketParser):
    """Shared Gmail confirmation parser for US cinema apps & theatre chains."""

    source_name = "fandango"
    default_cinema = "US Cinema"

    def parse_messages(self, raw_text: str, year_filter: Optional[int] = None) -> List[RawTransaction]:
        blocks = re.split(r"(?m)^(?:=== MESSAGE|From:)", raw_text)
        txs: List[RawTransaction] = []
        seen_ids: set[str] = set()

        for block in blocks:
            if not block.strip():
                continue
            plain = re.sub(r"<[^>]+>", " ", block)
            plain = re.sub(r"\s+", " ", plain)

            # Skip cancelled/refunded confirmations
            if re.search(r"\b(?:order\s+cancel(?:led|ed)|ticket\s+refund(?:ed)?|reservation\s+cancel(?:led|ed))\b", plain, re.I):
                continue

            bid_m = re.search(
                r"(?:Confirmation\s*(?:Number|No\.?|Code|#)|Order\s*(?:Number|No\.?|ID|#)|Reservation\s*(?:Number|ID|#))\s*[:#-]?\s*([A-Z0-9-]{5,24})",
                plain,
                re.I,
            )
            if not bid_m:
                continue
            booking_id = bid_m.group(1).strip()
            if booking_id in seen_ids:
                continue

            date_m = US_DATE_REGEX.search(plain)
            if not date_m:
                continue
            show_date = _parse_us_date(date_m.group(1))
            if not show_date:
                continue
            if year_filter and not show_date.startswith(str(year_filter)):
                continue

            time_24, time_disp = _parse_us_time(plain)

            title_m = re.search(
                r"(?:Movie|Film|Title|Now\s+Showing)\s*[:|-]\s*([^|\n]{2,90}?)(?:\s*\((?:G|PG|PG-13|R|NC-17|NR|IMAX|Dolby|3D|2D|RPX|4DX|XD)|\s+Date|\s+Showtime|\s+Theater|\s+Theatre|\s+Location|\s+Auditorium)",
                plain,
                re.I,
            )
            title = title_m.group(1).strip() if title_m else "Unknown Film"

            rating_m = re.search(r"\b(PG-13|NC-17|PG|NR|R|G)\b(?=\s*(?:\)|•|\||·|Runtime|mins?))", plain)
            censor_rating = rating_m.group(1) if rating_m else None

            fmt_m = re.search(r"\b(IMAX\s*70mm|IMAX\s*3D|IMAX|Dolby\s*Cinema|Dolby|RPX|4DX|ScreenX|RealD\s*3D|XD|70mm|35mm|Laser|3D|2D)\b", plain, re.I)
            fmt = fmt_m.group(1).strip() if fmt_m else "2D"

            cinema_m = re.search(
                r"(?:Theater|Theatre|Cinema|Location)\s*[:|-]\s*([^|\n]{3,95}?)(?:\s+Auditorium|\s+Screen|\s+Seat|\s+Date|\s+Showtime|\s+Order)",
                plain,
                re.I,
            )
            cinema = cinema_m.group(1).strip() if cinema_m else self.default_cinema

            screen_m = re.search(
                r"(?:Auditorium|Theater\s*Room|Screen)\s*[:#-]?\s*([A-Z0-9][A-Z0-9 ]{0,14}?)(?=\s+(?:Date|Showtime|Time|Seats?|Reserved|Row|Order|Confirmation|Movie|Film|Theater|Theatre|Total|A-List)\b|[:|,]|$)",
                plain,
                re.I,
            )
            screen = f"Auditorium {screen_m.group(1).strip()}" if screen_m else "Auditorium 1"

            tier_m = re.search(r"\b(DOLBY|IMAX|RECLINER|PRIME|PREMIUM|VIP|BALCONY|RESERVED|STANDARD|GENERAL)\b", plain, re.I)
            tier = tier_m.group(1).upper() if tier_m else ("IMAX" if "IMAX" in fmt.upper() else "DOLBY" if "DOLBY" in fmt.upper() else "RESERVED")

            seats_m = re.search(
                r"(?:Reserved\s+Seats?|Seats?)\s*[:|-]\s*([A-Za-z0-9,\s-]{2,90}?)(?=\s+(?:A-List|Unlimited|Movie\s+Club|Discount|Savings|Promo|Total|Subtotal|Ticket|Convenience|Service|Booking|Order|Confirmation|Payment|Tax)\b|\s*\$|\s*USD\b|$)",
                plain,
                re.I,
            )
            seats = _parse_us_seats(seats_m.group(1), tier) if seats_m else []

            amt_m = re.search(
                r"(?:Order\s*Total|Total\s*(?:Paid|Charged|Amount)|Grand\s*Total|Amount\s*Paid)\s*[:|-]?\s*(?:USD|\$)?\s*([\d,]+(?:\.\d{1,2})?)",
                plain,
                re.I,
            )
            amount_paid = float(amt_m.group(1).replace(",", "")) if amt_m else 0.0

            fee_m = re.search(
                r"(?:Convenience\s*Fee|Service\s*Fee|Online\s*Fee|Booking\s*Fee)\s*[:|-]?\s*(?:USD|\$)?\s*([\d,]+(?:\.\d{1,2})?)",
                plain,
                re.I,
            )
            fee = float(fee_m.group(1).replace(",", "")) if fee_m else 0.0

            disc_m = re.search(
                r"(?:A-List\s*(?:Discount|Savings)|Unlimited\s*(?:Discount|Savings)|Movie\s*Club\s*(?:Credit|Savings)|Promo(?:\s*Code)?|Discount|Savings|Waived)\s*[:|-]?\s*-?\s*(?:USD|\$)?\s*([\d,]+(?:\.\d{1,2})?)",
                plain,
                re.I,
            )
            discount = float(disc_m.group(1).replace(",", "")) if disc_m else 0.0

            qty_m = re.search(r"(\d{1,2})\s*(?:x\s*)?(?:Adult|Senior|Child|General|Matinee|A-List|Unlimited|Member)?\s*Tickets?\b", plain, re.I)
            ticket_count = max(len(seats), int(qty_m.group(1)) if qty_m else 1)

            seen_ids.add(booking_id)
            txs.append(
                RawTransaction(
                    source=self.source_name,
                    booking_id=booking_id,
                    confirmation_no=booking_id,
                    movie_title_raw=title,
                    movie_title=title,
                    censor_rating=censor_rating,
                    format=fmt,
                    language_hint="English",
                    show_date=show_date,
                    show_time=time_24,
                    show_time_display=time_disp,
                    booking_datetime=None,
                    cinema=cinema,
                    screen=screen,
                    city="",
                    seat_tier=tier,
                    seats=seats,
                    ticket_count=ticket_count,
                    ticket_amount=max(round(amount_paid - fee + discount, 2), 0.0),
                    convenience_fee=fee,
                    offer_processing_fee=0.0,
                    other_items_amount=0.0,
                    other_items_desc=None,
                    discount=discount,
                    amount_paid=amount_paid,
                    payment_type="Card / Pass",
                )
            )
        return txs


class FandangoParser(GenericUSCinemaParser):
    source_name = "fandango"
    default_cinema = "Fandango Partner Theatre"


class AMCParser(GenericUSCinemaParser):
    source_name = "amc"
    default_cinema = "AMC Theatres"


class RegalParser(GenericUSCinemaParser):
    source_name = "regal"
    default_cinema = "Regal Cinemas"


class CinemarkParser(GenericUSCinemaParser):
    source_name = "cinemark"
    default_cinema = "Cinemark"


class AtomTicketsParser(GenericUSCinemaParser):
    source_name = "atom"
    default_cinema = "Atom Partner Theatre"


class AlamoDrafthouseParser(GenericUSCinemaParser):
    source_name = "alamo"
    default_cinema = "Alamo Drafthouse"
