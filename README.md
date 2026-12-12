# Curtain Raiser 2026

Your personal 2026 Cinema Wrapped across **US** (**AMC Theatres**, **Fandango**, **Regal**, **Cinemark**, **Atom Tickets**, **Alamo Drafthouse**, and regional chains) and **India** (**BookMyShow**, **District**, **PVR INOX**, and **Cinepolis**).

- **Live Preview + Copy Prompt**: https://rohithraj.github.io/curtain-raiser/
- **LLM Runbook**: [RUN.md](RUN.md)
- **Copyable Prompt**: [PROMPT.md](PROMPT.md)
- **Security Model**: [SECURITY.md](SECURITY.md)

## Make your own in 1 step

1. Open https://rohithraj.github.io/curtain-raiser/ and click **Copy prompt** (or copy the single line from [PROMPT.md](PROMPT.md)).
2. Paste it into **Claude**, **ChatGPT**, **Gemini**, **Cursor**, or **Antigravity** and approve read-only Gmail access.
3. Your assistant reads [RUN.md](RUN.md) and hands you a **1-tap personal link** (`https://rohithraj.github.io/curtain-raiser/view/#...`) that opens the exact official Curtain Raiser 2026 app directly in your browser — automatically adapting currency (`$` / `Rs. `), seat layout, and city theatre map for US or India bookings.

## How it stays pixel-identical across Claude, ChatGPT, and Gemini

- **Zero sandbox drift**: Instead of letting Claude Artifacts, ChatGPT Canvas, or Gemini Canvas freehand inconsistent UIs inside CSP-restricted iframes, all three LLMs encode your sanitized 2026 ticket data into the `#` URL fragment of the official hosted viewer (`view/index.html`), backed by the single pinned runtime (`engine/curtain-raiser.css` and `engine/curtain-raiser.js`).
- **100% private**: URL `#` fragments stay strictly inside your browser and are never transmitted to GitHub or any server.
- Coding agents with CLI access can also run `python3 build_html.py` to compile a 100% offline standalone single-file HTML with strict `connect-src 'none'` CSP.

## What is included

- **11-chapter 9:16 vertical movie reel**: Full-bleed HD posters, living motion film clips, 35mm sprocket rails on desktop, and touch-swipe support on mobile.
- **Interactive city theatre map**: Auto-scales GPS theatre pins and visit circuits for any US or Indian city.
- **Auditorium seat layout and character**: Dynamically plots every booked chair by tier, row depth, and seat number to classify your seating profile.
- **4-tier Premiere Standing**: Prioritizes Premiere Shows, First Day First Show, First Day, and First Weekend screenings.
- **8 End Credits cinephile archetypes**: Scored across genres, rewatches, seat placement, weekday/weekend habits, and pass/fee savings (including AMC Stubs A-List, Regal Unlimited, Cinemark Movie Club, BookMyShow, and District offers).
- **Poster Studio**: Exports & shares 1080x1920 PNG cards defaulting to **2026 Poster Wall**, plus End Credits, Seat and Map, and Box Office Stub.
- **The Cutting Room Floor**: Uncheck tickets booked for friends or family, filter by app, and reload the entire wrap immediately.

## Local CLI build

```bash
# Build public preview (index.html, docs/index.html) and hosted engine/ assets
python3 build_html.py --demo

# Build a personal offline US wrap (USD)
python3 build_wrapped.py \
  --user "Your Name" \
  --city "New York" \
  --year 2026 \
  --currency "$" \
  --amc path/to/amc_emails.txt \
  --fandango path/to/fandango_emails.txt \
  --alamo path/to/alamo_emails.txt \
  --meta path/to/movie_metadata.json \
  --out data/wrapped_2026.json

# Or build a personal offline India wrap (INR)
python3 build_wrapped.py \
  --user "Your Name" \
  --city "Bengaluru" \
  --year 2026 \
  --bms path/to/bms_emails.txt \
  --district path/to/district_emails.txt \
  --meta path/to/movie_metadata.json \
  --out data/wrapped_2026.json

python3 build_html.py --input data/wrapped_2026.json --out dist/curtain_raiser_2026.html
python3 security_check.py index.html
```

## License

MIT. See [LICENSE](LICENSE).
