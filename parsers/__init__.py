"""Pluggable parser registry for Curtain Raiser.

Supported cinema platforms:
- bookmyshow: BookMyShow Gmail confirmations
- district: District (by Zomato) Gmail confirmations
- pvr: PVR INOX Gmail confirmations
- cinepolis: Cinepolis Gmail confirmations
"""

from parsers.bookmyshow import BookMyShowParser
from parsers.district import DistrictParser
from parsers.pvr_cinepolis import PVRInoxParser, CinepolisParser

PARSERS = {
    "bookmyshow": BookMyShowParser,
    "district": DistrictParser,
    "pvr": PVRInoxParser,
    "cinepolis": CinepolisParser,
}
