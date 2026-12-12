"""Build unified Curtain Raiser JSON payload from multi-app Gmail ticket dumps.

Supports India (BookMyShow, District, PVR INOX, Cinepolis) and US
(Fandango, AMC Theatres, Regal, Cinemark, Atom Tickets, Alamo Drafthouse).
All personal paths, usernames, cities, and metadata are passed via CLI flags
so the script contains zero hardcoded personal data.
"""

from __future__ import annotations

import argparse
import base64
import io
import json
import re
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List, Optional

from PIL import Image

from parsers.bookmyshow import BookMyShowParser
from parsers.district import DistrictParser
from parsers.pvr_cinepolis import CinepolisParser, PVRInoxParser
from parsers.us_cinemas import (
    AlamoDrafthouseParser,
    AMCParser,
    AtomTicketsParser,
    CinemarkParser,
    FandangoParser,
    RegalParser,
)
from schema import RawTransaction

ROOT = Path(__file__).resolve().parent


def encode_image_data_uri(img_path: Path, max_size=(840, 1260), quality=86) -> str:
    im = Image.open(img_path).convert("RGB")
    im.thumbnail(max_size, Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, format="WEBP", quality=quality, method=6)
    b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:image/webp;base64,{b64}"


def normalize_cinema_name(raw: str) -> str:
    s = re.sub(r"\s+", " ", raw.strip())
    s = re.sub(r",\s*(?:Hyderabad|Bengaluru|Bangalore|Mumbai|Delhi|Chennai|Pune|Kolkata)\s*$", "", s, flags=re.I)
    if "Next Galleria Mall" in s and "Panjagutta" in s:
        return "PVR: Next Galleria Mall, Panjagutta"
    if "PVR Central Mall" in s or "PVR: Central Mall" in s:
        return "PVR: Central Mall, Panjagutta"
    if "Irrum Manzil" in s:
        return "PVR: Irrum Manzil"
    if "RK Cineplex" in s:
        return "PVR: RK Cineplex"
    if "Musarambagh" in s:
        return "PVR: Musarambagh"
    if "AMB Cinemas" in s:
        return "AMB Cinemas: Gachibowli"
    if "ALLU Cinemas" in s:
        return "ALLU Cinemas: Kokapet"
    if "AAA Cinemas" in s:
        return "AAA Cinemas: Ameerpet"
    if "ART Cinemas" in s:
        return "ART Cinemas: Vanasthalipuram"
    return s


def classify_time_slot(hhmm: str) -> str:
    hour = int(hhmm.split(":")[0])
    if hour < 12:
        return "Morning Show"
    if hour < 16:
        return "Matinee"
    if hour < 21:
        return "Evening Show"
    return "Late Night"


def classify_depth(row: str, tier: str) -> str:
    r = row.upper()
    t = tier.upper()
    if t in {"RECLINER", "PLATINUM", "ROYAL", "INSIGNIA", "LUXE"}:
        return "Back Bencher"
    if r in {"A", "B", "C", "D"}:
        return "First Bencher"
    if r in {"E", "F", "G", "H", "I", "J"}:
        return "Golden Middle"
    return "Back Bencher"


def classify_lateral(row: str, num: int, cinema: str) -> str:
    if row.upper() == "E" and num >= 18 and "Musarambagh" in cinema:
        if 10 <= num <= 28:
            return "Center Sweet Spot"
        return "Aisle / Wing"
    if 4 <= num <= 13:
        return "Center Sweet Spot"
    return "Aisle / Wing"


def classify_premiere(days_since_release: Optional[int], show_time: str) -> tuple[Optional[str], int]:
    """Strict 4-tier Premiere Standing priority:
    1 = Premiere Show (before official release date)
    2 = First Day First Show (release day before 12:00 PM)
    3 = First Day (release day)
    4 = First Weekend (days 1 to 3 after release)
    """
    if days_since_release is None:
        return None, 99
    hour = int(show_time.split(":")[0])
    if days_since_release < 0:
        return "Premiere Show", 1
    if days_since_release == 0 and hour < 12:
        return "First Day First Show", 2
    if days_since_release == 0:
        return "First Day", 3
    if 1 <= days_since_release <= 3:
        return "First Weekend", 4
    return None, 99


def build(
    user_name: str = "Cinephile",
    city: str = "Your City",
    year: int = 2026,
    currency_symbol: Optional[str] = None,
    bms_path: Optional[Path] = None,
    district_path: Optional[Path] = None,
    pvr_path: Optional[Path] = None,
    cinepolis_path: Optional[Path] = None,
    fandango_path: Optional[Path] = None,
    amc_path: Optional[Path] = None,
    regal_path: Optional[Path] = None,
    cinemark_path: Optional[Path] = None,
    atom_path: Optional[Path] = None,
    alamo_path: Optional[Path] = None,
    metadata_path: Optional[Path] = None,
    coords_path: Optional[Path] = None,
    out_json: Optional[Path] = None,
    scrub_booking_ids: bool = True,
) -> Dict[str, Any]:
    def _parse(parser_cls, path: Optional[Path]) -> List[RawTransaction]:
        if path and path.exists():
            return parser_cls().parse_messages(path.read_text(encoding="utf-8"), year_filter=year)
        return []

    bms_txs = _parse(BookMyShowParser, bms_path)
    dist_txs = _parse(DistrictParser, district_path)
    pvr_txs = _parse(PVRInoxParser, pvr_path)
    cine_txs = _parse(CinepolisParser, cinepolis_path)
    fandango_txs = _parse(FandangoParser, fandango_path)
    amc_txs = _parse(AMCParser, amc_path)
    regal_txs = _parse(RegalParser, regal_path)
    cinemark_txs = _parse(CinemarkParser, cinemark_path)
    atom_txs = _parse(AtomTicketsParser, atom_path)
    alamo_txs = _parse(AlamoDrafthouseParser, alamo_path)

    india_txs = bms_txs + dist_txs + pvr_txs + cine_txs
    us_txs = fandango_txs + amc_txs + regal_txs + cinemark_txs + atom_txs + alamo_txs

    if not currency_symbol:
        currency_symbol = "$" if (us_txs and not india_txs) else "Rs. "

    all_txs = sorted(
        india_txs + us_txs,
        key=lambda t: (t.show_date, t.show_time, t.booking_datetime or ""),
    )

    metadata: Dict[str, Any] = (
        json.loads(metadata_path.read_text(encoding="utf-8"))
        if metadata_path and metadata_path.exists()
        else {}
    )
    cinema_coords: Dict[str, Any] = (
        json.loads(coords_path.read_text(encoding="utf-8"))
        if coords_path and coords_path.exists()
        else {}
    )

    poster_cache: Dict[str, str] = {}
    orders: List[Dict[str, Any]] = []

    source_labels = {
        "bookmyshow": "BookMyShow",
        "district": "District",
        "pvr": "PVR INOX",
        "cinepolis": "Cinepolis",
        "fandango": "Fandango",
        "amc": "AMC Theatres",
        "regal": "Regal",
        "cinemark": "Cinemark",
        "atom": "Atom Tickets",
        "alamo": "Alamo Drafthouse",
    }

    for idx, tx in enumerate(all_txs, 1):
        meta = metadata.get(tx.movie_title, {})
        poster_ref = meta.get("poster_url") or meta.get("poster_file")
        if poster_ref and tx.movie_title not in poster_cache:
            if isinstance(poster_ref, str) and poster_ref.startswith("https://"):
                poster_cache[tx.movie_title] = poster_ref
            else:
                local_p = ROOT / str(poster_ref)
                if local_p.exists():
                    poster_cache[tx.movie_title] = encode_image_data_uri(local_p, (840, 1260), 86)

        cinema_norm = normalize_cinema_name(tx.cinema)
        show_dt = datetime.strptime(f"{tx.show_date} {tx.show_time}", "%Y-%m-%d %H:%M")

        lead_hours = None
        if tx.booking_datetime:
            try:
                bdt = datetime.fromisoformat(tx.booking_datetime)
                lead_hours = round(max((show_dt - bdt).total_seconds() / 3600.0, 0.0), 1)
            except Exception:
                lead_hours = None

        release_date = meta.get("release_date")
        days_since_release = None
        if release_date:
            rdt = datetime.strptime(release_date, "%Y-%m-%d")
            days_since_release = (show_dt.date() - rdt.date()).days

        release_badge, release_priority = classify_premiere(days_since_release, tx.show_time)

        seats_out = []
        for s in tx.seats:
            depth = classify_depth(s.row, s.tier)
            lateral = classify_lateral(s.row, s.number, cinema_norm)
            is_golden = depth == "Golden Middle" and lateral == "Center Sweet Spot"
            seats_out.append({
                "raw": s.raw,
                "tier": s.tier,
                "row": s.row,
                "number": s.number,
                "depth": depth,
                "lateral": lateral,
                "isGolden": is_golden,
            })

        orders.append({
            "orderUid": f"ORD-{idx:02d}",
            "source": tx.source,
            "sourceLabel": source_labels.get(tx.source, tx.source.title()),
            "bookingId": f"CR-{year}-{idx:02d}" if scrub_booking_ids else tx.booking_id,
            "screeningKey": f"{tx.movie_title}|{tx.show_date}|{tx.show_time}|{cinema_norm}|{tx.screen}",
            "movieTitle": tx.movie_title,
            "censorRating": tx.censor_rating or "UA",
            "format": tx.format,
            "language": tx.language_hint or meta.get("language", "Unknown"),
            "industry": meta.get("industry", "Cinema"),
            "genres": meta.get("genres", ["Drama"]),
            "director": meta.get("director", ""),
            "cast": meta.get("cast", []),
            "tagline": meta.get("tagline", ""),
            "runtimeMin": int(meta.get("runtime_min", 145)),
            "releaseDate": release_date,
            "daysSinceRelease": days_since_release,
            "releaseBadge": release_badge,
            "releasePriority": release_priority,
            "showDate": tx.show_date,
            "showDatePretty": show_dt.strftime("%d %b %Y"),
            "showTime24": tx.show_time,
            "showTimeDisplay": tx.show_time_display,
            "timeSlot": classify_time_slot(tx.show_time),
            "dayOfWeek": show_dt.strftime("%A"),
            "dayShort": show_dt.strftime("%a"),
            "isWeekend": show_dt.weekday() in (5, 6),
            "monthNum": show_dt.month,
            "monthName": show_dt.strftime("%B"),
            "monthShort": show_dt.strftime("%b"),
            "cinema": cinema_norm,
            "screen": tx.screen,
            "city": tx.city or city,
            "seatTier": tx.seat_tier,
            "seats": seats_out,
            "seatLabels": [s["raw"] for s in seats_out],
            "ticketCount": tx.ticket_count,
            "ticketAmount": tx.ticket_amount,
            "convenienceFee": tx.convenience_fee,
            "offerProcessingFee": tx.offer_processing_fee,
            "otherItemsAmount": tx.other_items_amount,
            "otherItemsDesc": tx.other_items_desc,
            "discount": tx.discount,
            "amountPaid": tx.amount_paid,
            "paymentType": "Card / UPI",
            "leadHours": lead_hours,
        })

    end_art_path = ROOT / "assets" / "end_credits_art.webp"
    end_art_uri = (
        "data:image/webp;base64," + base64.b64encode(end_art_path.read_bytes()).decode("ascii")
        if end_art_path.exists()
        else ""
    )

    stills: Dict[str, str] = {}
    for key, fname in [
        ("odyssey1", "posters/still_odyssey.jpg"),
        ("odyssey2", "posters/still_odyssey_2.jpg"),
        ("hailmary1", "posters/still_hailmary.jpg"),
        ("hailmary2", "posters/still_hailmary_2.jpg"),
    ]:
        sp = ROOT / fname
        if sp.exists():
            stills[key] = encode_image_data_uri(sp, (1440, 810), 86)

    scanned_apps: List[Dict[str, Any]] = []
    if us_txs or any([fandango_path, amc_path, regal_path, cinemark_path, atom_path, alamo_path]):
        scanned_apps.extend([
            {"name": "AMC Theatres", "ordersFound": len(amc_txs)},
            {"name": "Fandango", "ordersFound": len(fandango_txs)},
            {"name": "Regal", "ordersFound": len(regal_txs)},
            {"name": "Cinemark", "ordersFound": len(cinemark_txs)},
            {"name": "Atom Tickets", "ordersFound": len(atom_txs)},
            {"name": "Alamo Drafthouse", "ordersFound": len(alamo_txs)},
        ])
    if india_txs or not scanned_apps or any([bms_path, district_path, pvr_path, cinepolis_path]):
        scanned_apps.extend([
            {"name": "BookMyShow", "ordersFound": len(bms_txs)},
            {"name": "District", "ordersFound": len(dist_txs)},
            {"name": "PVR INOX", "ordersFound": len(pvr_txs)},
            {"name": "Cinepolis", "ordersFound": len(cine_txs)},
        ])

    payload = {
        "meta": {
            "appName": "Curtain Raiser",
            "year": year,
            "userName": user_name,
            "city": city,
            "currencySymbol": currency_symbol,
            "isPublicDemo": False,
            "scannedApps": scanned_apps,
            "excludedNonMovies": [],
            "generatedAt": datetime.now().strftime("%Y-%m-%d"),
        },
        "cinemaCoords": cinema_coords,
        "media": {
            "endCreditsArt": end_art_uri,
            "stills": stills,
        },
        "posters": poster_cache,
        "orders": orders,
    }

    if out_json:
        out_json.parent.mkdir(parents=True, exist_ok=True)
        out_json.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    return payload


def main() -> None:
    ap = argparse.ArgumentParser(description="Build Curtain Raiser wrapped JSON from Gmail ticket exports (US & India).")
    ap.add_argument("--user", default="Cinephile", help="Display name on the wrapped")
    ap.add_argument("--city", default="Your City", help="Primary city name")
    ap.add_argument("--year", type=int, default=2026, help="Year filter (default: 2026)")
    ap.add_argument("--currency", default=None, help="Currency prefix (auto-detects '$' for US or 'Rs. ' for India)")
    ap.add_argument("--bms", type=Path, default=None, help="Path to BookMyShow Gmail text dump")
    ap.add_argument("--district", type=Path, default=None, help="Path to District Gmail text dump")
    ap.add_argument("--pvr", type=Path, default=None, help="Path to PVR INOX Gmail text dump")
    ap.add_argument("--cinepolis", type=Path, default=None, help="Path to Cinepolis Gmail text dump")
    ap.add_argument("--fandango", type=Path, default=None, help="Path to Fandango Gmail text dump")
    ap.add_argument("--amc", type=Path, default=None, help="Path to AMC Theatres / A-List Gmail text dump")
    ap.add_argument("--regal", type=Path, default=None, help="Path to Regal Cinemas / Unlimited Gmail text dump")
    ap.add_argument("--cinemark", type=Path, default=None, help="Path to Cinemark / Movie Club Gmail text dump")
    ap.add_argument("--atom", type=Path, default=None, help="Path to Atom Tickets Gmail text dump")
    ap.add_argument("--alamo", type=Path, default=None, help="Path to Alamo Drafthouse Gmail text dump")
    ap.add_argument("--meta", type=Path, default=None, help="Path to movie metadata JSON")
    ap.add_argument("--coords", type=Path, default=None, help="Path to cinema GPS coordinates JSON")
    ap.add_argument("--out", type=Path, default=ROOT / "data" / "wrapped_2026.json", help="Output JSON path")
    args = ap.parse_args()

    p = build(
        user_name=args.user,
        city=args.city,
        year=args.year,
        currency_symbol=args.currency,
        bms_path=args.bms,
        district_path=args.district,
        pvr_path=args.pvr,
        cinepolis_path=args.cinepolis,
        fandango_path=args.fandango,
        amc_path=args.amc,
        regal_path=args.regal,
        cinemark_path=args.cinemark,
        atom_path=args.atom,
        alamo_path=args.alamo,
        metadata_path=args.meta,
        coords_path=args.coords,
        out_json=args.out,
    )
    print(f"Built {args.out}: {len(p['orders'])} orders")


if __name__ == "__main__":
    main()
