# Curtain Raiser 2026

Your personal 2026 Cinema Wrapped across **BookMyShow**, **District**, **PVR INOX**, and **Cinepolis**.

- **Live Preview + Copy Prompt**: [https://rohithraj.github.io/curtain-raiser/](https://rohithraj.github.io/curtain-raiser/)
- **LLM Runbook**: [RUN.md](RUN.md)
- **Copyable Prompt**: [PROMPT.md](PROMPT.md)
- **Security Model**: [SECURITY.md](SECURITY.md)

## Make your own in 2 minutes

1. Open the live preview site and select **Copy LLM prompt** (or copy it from [PROMPT.md](PROMPT.md)).
2. Paste the prompt into **Gemini**, **ChatGPT**, **Claude**, **Cursor**, or **Antigravity**.
3. Approve read-only Gmail access so your assistant can scan your 2026 cinema ticket confirmations and follow [RUN.md](RUN.md).
4. Open the standalone HTML it generates (or paste its JSON output into **How it works -> Preview my wrapped** on the site to render and download offline).

## What is included

- **11-chapter 9:16 vertical movie reel**: Full-bleed HD posters, living motion film clips, 35mm sprocket rails on desktop, and touch-swipe support on mobile.
- **Interactive city theatre map**: Auto-scales GPS theatre pins and visit circuits for any city.
- **BookMyShow-style seat layout and character**: Plots every booked chair by tier, row depth, and seat number to classify your seating profile.
- **4-tier Premiere Standing**: Prioritizes Premiere Shows, First Day First Show, First Day, and First Weekend screenings.
- **8 End Credits cinephile archetypes**: Scored across genres, rewatches, seat placement, weekday/weekend habits, and fee savings.
- **Poster Studio**: Exports 1080x1920 PNG cards defaulting to **2026 Poster Wall**, plus End Credits, Seat and Map, and Box Office Stub.
- **The Cutting Room Floor**: Uncheck tickets booked for friends or family and reload the entire wrap immediately.
- **Dark and light themes**: Built with warm neutral tokens, zero external scripts, and strict `connect-src 'none'` CSP.

## Local CLI build

```bash
# Build the public preview site (docs/index.html)
python3 build_html.py --demo

# Build a personal wrap from your own Gmail text dumps
python3 build_wrapped.py \
  --user "Your Name" \
  --city "Bengaluru" \
  --year 2026 \
  --bms path/to/bms_emails.txt \
  --district path/to/district_emails.txt \
  --meta path/to/movie_metadata.json \
  --out data/wrapped_2026.json

python3 build_html.py --input data/wrapped_2026.json --out dist/curtain_raiser_2026.html

# Run automated security, CSP, XSS, and privacy checks
python3 security_check.py docs/index.html
```

## License

MIT. See [LICENSE](LICENSE).
