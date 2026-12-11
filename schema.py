"""Unified schema and pluggable parser interface for Curtain Raiser.

V1 ships with BookMyShow (`parsers/bookmyshow.py`).
V2 platforms (District, PVR INOX, Cinepolis) implement `BaseTicketParser`
and emit identical `RawTransaction` objects into the same analytics pipeline.
"""

from __future__ import annotations
from dataclasses import dataclass, field, asdict
from typing import List, Optional, Dict, Any


@dataclass
class SeatInfo:
    raw: str
    tier: str          # e.g., GOLD, PLATINUM, CLASSIC
    row: str           # e.g., A, C, E, F, H, N
    number: int        # e.g., 13


@dataclass
class RawTransaction:
    source: str                     # "bookmyshow" | "district" | "pvr" | "cinepolis"
    booking_id: str
    confirmation_no: Optional[str]
    movie_title_raw: str
    movie_title: str
    censor_rating: Optional[str]
    format: str                     # "2D", "DOLBY CINEMA 2D", "IMAX", etc.
    language_hint: Optional[str]
    show_date: str                  # YYYY-MM-DD
    show_time: str                  # HH:MM (24h)
    show_time_display: str          # e.g., "04:35 PM"
    booking_datetime: Optional[str] # ISO string
    cinema: str
    screen: str
    city: str
    seat_tier: str
    seats: List[SeatInfo]
    ticket_count: int
    ticket_amount: float
    convenience_fee: float
    offer_processing_fee: float
    other_items_amount: float
    other_items_desc: Optional[str]
    discount: float
    amount_paid: float
    payment_type: str
    poster_url: Optional[str] = None
    is_cancelled: bool = False

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


class BaseTicketParser:
    """Base interface for platform email parsers (V1: BMS, V2: District/PVR/Cinepolis)."""

    source_name: str = "unknown"

    def parse_messages(self, raw_text: str, year_filter: Optional[int] = None) -> List[RawTransaction]:
        raise NotImplementedError
