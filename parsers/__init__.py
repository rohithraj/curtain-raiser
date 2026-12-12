"""Pluggable parser registry for Curtain Raiser.

Supported cinema platforms:
India:
- bookmyshow: BookMyShow Gmail confirmations
- district: District (by Zomato) Gmail confirmations
- pvr: PVR INOX Gmail confirmations
- cinepolis: Cinepolis Gmail confirmations

United States:
- fandango: Fandango Gmail confirmations
- amc: AMC Theatres / AMC Stubs A-List Gmail confirmations
- regal: Regal Cinemas / Regal Unlimited Gmail confirmations
- cinemark: Cinemark / Movie Club Gmail confirmations
- atom: Atom Tickets Gmail confirmations
- alamo: Alamo Drafthouse Gmail confirmations
"""

from parsers.bookmyshow import BookMyShowParser
from parsers.district import DistrictParser
from parsers.pvr_cinepolis import PVRInoxParser, CinepolisParser
from parsers.us_cinemas import (
    AlamoDrafthouseParser,
    AMCParser,
    AtomTicketsParser,
    CinemarkParser,
    FandangoParser,
    RegalParser,
)

PARSERS = {
    "bookmyshow": BookMyShowParser,
    "district": DistrictParser,
    "pvr": PVRInoxParser,
    "cinepolis": CinepolisParser,
    "fandango": FandangoParser,
    "amc": AMCParser,
    "regal": RegalParser,
    "cinemark": CinemarkParser,
    "atom": AtomTicketsParser,
    "alamo": AlamoDrafthouseParser,
}
