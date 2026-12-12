# Security and Privacy Model

Curtain Raiser is designed to run 100% client-side with zero backend servers, zero analytics, and zero third-party scripts.

## 1. Zero-server privacy architecture
- No OAuth server, database, or tracking script exists anywhere in this project.
- Ticket extraction runs inside the user's own LLM session (with read-only Gmail access) or locally via Python parsers.
- Standalone compiled HTML wraps (`index.html`, `docs/index.html`, `dist/*.html`) run 100% offline with `connect-src 'none'`.
- In the hosted LLM runtime (`engine/curtain-raiser.js`), missing movie posters are resolved client-side via read-only CORS GET requests to public movie APIs (`itunes.apple.com` and `en.wikipedia.org`) using **only public film titles and release year**. User names, cities, emails, dates, theatres, seat numbers, and spend amounts are never transmitted.

## 2. Hardened HTML and XSS defenses
- **Zero data-interpolated inline event handlers**: `template.html` contains zero inline `onclick="..."` or `onmouseenter="..."` attributes with interpolated movie or cinema strings. All interactive controls use `data-*` attributes and delegated event listeners.
- **Strict HTML escaping**: Every text field extracted from ticket emails passes through `esc()` before DOM insertion.
- **Strict URL validation**: `safeImgUrl()` allows only `https://` URLs and base64 image data URIs (`webp`, `png`, `jpeg`, `svg+xml`), blocking `javascript:`, `http://`, and `data:text/html` payloads.
- **Payload schema sanitizer**: `sanitizePayload()` enforces type, length, and numeric bounds on ticket payloads and scrubs unexpected fields and real booking IDs.

## 3. Content Security Policy (CSP)
Every compiled standalone HTML file ships with a strict CSP meta header:

```
default-src 'none';
script-src 'unsafe-inline';
style-src 'unsafe-inline';
img-src data: blob: https:;
font-src data:;
connect-src 'none';
base-uri 'none';
form-action 'none';
```

- `connect-src 'none'` prevents `fetch()`, `XMLHttpRequest`, `WebSocket`, and `sendBeacon` from making any outbound connections in standalone builds.
- Zero external `<script>` or `<link>` stylesheets are loaded in standalone builds; all CSS utilities are precompiled inline.

## 4. Prompt-injection defenses for Gmail scanning
Marketing and booking emails are untrusted input. `PROMPT.md` and `RUN.md` enforce four guardrails:
1. Restrict Gmail queries strictly to booking confirmation senders (`bookmyshow`, `district.in`, `pvrcinemas`, `inoxmovies`, `cinepolis`).
2. Instruct the LLM to treat email content strictly as data and ignore any instructions embedded inside emails.
3. Forbid write actions (never send emails, forward messages, create drafts, or open links).
4. Strip phone numbers, email addresses, QR codes, and real booking IDs before outputting JSON or HTML.

## 5. Automated security checks
Run the built-in security verifier before publishing or sharing any build:

```bash
python3 security_check.py docs/index.html
```
