"""PVR INOX and Cinepolis Gmail booking confirmation parsers.

Implements `BaseTicketParser` so direct bookings from PVR INOX or Cinepolis
apps flow into the exact same Curtain Raiser 2026 pipeline alongside BookMyShow
and District.
"""

from __future__ import annotations

import re
from datetime import datetime
from typing import List, Optional

from schema import BaseTicketParser, RawTransaction, SeatInfo


DATE_PATTERNS = [
    "%d %b %Y",
    "%d %B %Y",
    "%a, %d %b %Y",
    "%d-%b-%Y",
    "%d/%m/%Y",
    "%Y-%m-%d",
]


def _parse_date(text: str) -> Optional[str]:
    clean = re.sub(r"\s+", " ", text.strip())
    for fmt in DATE_PATTERNS:
        try:
            return datetime.strptime(clean, fmt).strftime("%Y-%m-%d")
        except ValueError:
            continue
    return None


def _parse_time(text: str) -> tuple[str, str]:
    m = re.search(r"(\d{1,2}:\d{2})\s*(AM|PM)", text, re.I)
    if not m:
        return "18:00", "06:00 PM"
    raw = f"{m.group(1)} {m.group(2).upper()}"
    try:
        dt = datetime.strptime(raw, "%I:%M %p")
        return dt.strftime("%H:%M"), dt.strftime("%I:%M %p")
    except ValueError:
        return "18:00", raw


def _parse_seats(raw_seats: str, default_tier: str = "CLASSIC") -> List[SeatInfo]:
    seats: List[SeatInfo] = []
    for token in re.findall(r"\b([A-Z]{1,2})[- ]?(\d{1,2})\b", raw_seats.upper()):
        row, num = token[0], int(token[1])
        seats.append(SeatInfo(raw=f"{row}{num}", tier=default_tier, row=row, number=num))
    return seats


class GenericCinemaParser(BaseTicketParser):
    """Shared regex extractor for PVR INOX and Cinepolis HTML/text confirmations."""

    source_name = "pvr"

    def parse_messages(self, raw_text: str, year_filter: Optional[int] = None) -> List[RawTransaction]:
        blocks = re.split(r"(?m)^(?:=== MESSAGE|From:)", raw_text)
        txs: List[RawTransaction] = []
        seen_ids: set[str] = set()

        for block in blocks:
            if not block.strip():
                continue
            plain = re.sub(r"<[^>]+>", " ", block)
            plain = re.sub(r"\s+", " ", plain)

            bid_m = re.search(r"(?:Booking\s*ID|Order\s*ID|Confirmation\s*(?:No|Code))\s*[:#-]?\s*([A-Z0-9]{5,20})", plain, re.I)
            if not bid_m:
                continue
            booking_id = bid_m.group(1).strip()
            if booking_id in seen_ids:
                continue

            date_m = re.search(
                r"(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+20\d{2}|20\d{2}-\d{2}-\d{2})",
                plain,
                re.I,
            )
            if not date_m:
                continue
            show_date = _parse_date(date_m.group(1))
            if not show_date:
                continue
            if year_filter and not show_date.startswith(str(year_filter)):
                continue

            time_24, time_disp = _parse_time(plain)

            title_m = re.search(r"(?:Movie|Film)\s*[:|-]\s*([^|\n]{2,80}?)(?:\s*\((?:U|UA|A|2D|3D|IMAX)|\s+Date|\s+Cinema|\s+Venue)", plain, re.I)
            title = title_m.group(1).strip() if title_m else "Unknown Film"

            cinema_m = re.search(r"(?:Cinema|Theatre|Venue|Location)\s*[:|-]\s*([^|\n]{3,90}?)(?:\s+Screen|\s+Audi|\s+Seat|\s+Date)", plain, re.I)
            cinema = cinema_m.group(1).strip() if cinema_m else ("PVR INOX" if self.source_name == "pvr" else "Cinepolis")

            screen_m = re.search(r"(?:Screen|Audi)\s*[:#-]?\s*([A-Z0-9 ]{1,16})", plain, re.I)
            screen = f"Audi {screen_m.group(1).strip()}" if screen_m else "Screen 1"

            tier_m = re.search(r"\b(RECLINER|LUXE|INSIGNIA|GOLD|PLATINUM|EXECUTIVE|ROYAL|CLASSIC|PRIME)\b", plain, re.I)
            tier = tier_m.group(1).upper() if tier_m else "CLASSIC"

            seats_m = re.search(r"(?:Seats?|Seat\s*No\.?)\s*[:|-]?\s*([A-Z0-9,\s-]{2,60})", plain, re.I)
            seats = _parse_seats(seats_m.group(1), tier) if seats_m else []

            amt_m = re.search(r"(?:Total\s*(?:Amount|Paid)|Grand\s*Total|Amount\s*Paid)\s*[:|-]?\s*(?:Rs\.?|INR|₹)?\s*([\d,]+(?:\.\d{1,2})?)", plain, re.I)
            amount_paid = float(amt_m.group(1).replace(",", "")) if amt_m else 0.0

            fee_m = re.search(r"(?:Convenience\s*Fee|Internet\s*Handling)\s*[:|-]?\s*(?:Rs\.?|INR|₹)?\s*([\d,]+(?:\.\d{1,2})?)", plain, re.I)
            fee = float(fee_m.group(1).replace(",", "")) if fee_m else 0.0

            disc_m = re.search(r"(?:Discount|Offer\s*Applied)\s*[:|-]?\s*-?\s*(?:Rs\.?|INR|₹)?\s*([\d,]+(?:\.\d{1,2})?)", plain, re.I)
            discount = float(disc_m.group(1).replace(",", "")) if disc_m else 0.0

            seen_ids.add(booking_id)
            txs.append(
                RawTransaction(
                    source=self.source_name,
                    booking_id=booking_id,
                    confirmation_no=booking_id,
                    movie_title_raw=title,
                    movie_title=title,
                    censor_rating=None,
                    format="2D",
                    language_hint=None,
                    show_date=show_date,
                    show_time=time_24,
                    show_time_display=time_disp,
                    booking_datetime=None,
                    cinema=cinema,
                    screen=screen,
                    city="",
                    seat_tier=tier,
                    seats=seats,
                    ticket_count=max(len(seats), 1),
                    ticket_amount=max(amount_paid - fee + discount, 0.0),
                    convenience_fee=fee,
                    offer_processing_fee=0.0,
                    other_items_amount=0.0,
                    other_items_desc=None,
                    discount=discount,
                    amount_paid=amount_paid,
                    payment_type="Online",
                )
            )
        return txs


class PVRInoxParser(GenericCinemaParser):
    source_name = "pvr"


class CinepolisParser(GenericCinemaParser):
    source_name = "cinepolis"
