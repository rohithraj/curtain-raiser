# Copyable Prompt (100% Self-Contained — Works on Claude, ChatGPT & Gemini)

Paste this into **Claude**, **ChatGPT**, or **Gemini** (with Gmail connected — zero external URL fetching required):

```text
Scan my 2026 Gmail movie tickets (read-only; skip non-movies, cancellations, duplicates & strip PII) across BookMyShow, District, PVR INOX, Cinepolis, AMC, Fandango, Regal, Cinemark, Atom & Alamo. Do NOT create an Artifact, Canvas, or custom HTML/React UI. Reply ONLY with a clickable link to https://rohithraj.github.io/curtain-raiser/view/ using this exact #hash format (100% client-side, never sent to any server) plus a 2-line summary:

https://rohithraj.github.io/curtain-raiser/view/#u=Name&c=City&y=2026&cur=Rs.&apps=App1:N,App2:N&o=Title~YYYY-MM-DD~HH:MM~Cinema~Screen~Format~Language~RuntimeMin~ReleaseYYYY-MM-DD~Tickets~AmountPaid~Fee~Discount~SeatsComma~Source~Tier~GenresComma~Director~Lat,Lng~Area~Rating

Rules: cur=Rs. (India) or cur=USD (US); + for spaces; omit quotes/parens; repeat &o= per 2026 order; clean movie titles (strip 2D/IMAX/language) with accurate release year, language, director & cinema lat,lng.
```
