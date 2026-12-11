"""Automated security, privacy, CSP, and XSS audit for Curtain Raiser builds."""

from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def check_html(target: Path) -> list[str]:
    failures: list[str] = []
    html = target.read_text(encoding="utf-8")
    stripped = re.sub(r"data:image/[a-z+]+;base64,[A-Za-z0-9+/=]+", "DATA_URI", html)

    # 1. Strict CSP meta tag
    csp_m = re.search(r'<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"', stripped)
    if not csp_m:
        failures.append("Missing Content-Security-Policy meta tag")
    else:
        csp = csp_m.group(1)
        for req in ("default-src 'none'", "connect-src 'none'", "base-uri 'none'", "form-action 'none'"):
            if req not in csp:
                failures.append(f"CSP missing required directive: {req}")

    # 2. Zero external script or stylesheet tags
    if re.search(r"<script\b[^>]*\bsrc=", stripped, re.I):
        failures.append("Found external <script src=...> tag (must be zero external scripts)")
    if re.search(r'<link\b[^>]*rel="stylesheet"', stripped, re.I):
        failures.append("Found external stylesheet <link> tag (must be inline static CSS)")

    # 3. Zero inline HTML event handlers or unsafe JS sinks
    inline_handlers = re.findall(r"<[a-z][^>]*\bon(?:click|error|load|mouseover|mouseenter|focus|blur)\s*=", stripped, re.I)
    if inline_handlers:
        failures.append(f"Found {len(inline_handlers)} inline HTML event handlers: {inline_handlers[:5]}")
    if re.search(r"javascript:", stripped, re.I):
        failures.append("Found javascript: URI scheme in output")
    if re.search(r"\beval\s*\(|\bnew\s+Function\s*\(", stripped):
        failures.append("Found eval() or new Function() in output")

    # 4. Zero internal VM paths or personal secrets/emails
    if "/home/antigravity" in stripped or "/opt/antigravity" in stripped:
        failures.append("Found leaked internal VM path in HTML")
    if re.search(r"[a-zA-Z0-9._%+-]+@(?:gmail|yahoo|outlook|hotmail)\.com", stripped, re.I):
        failures.append("Found leaked personal email address in HTML")
    if re.search(r"\bWQSFKPG\b|\bW7J[A-Z0-9]{4}\b", stripped):
        failures.append("Found un-scrubbed real BookMyShow booking ID in HTML")

    # 5. JS syntax + XSS injection resilience test via Node.js
    scripts = [m.group(1) for m in re.finditer(r"<script\b[^>]*>([\s\S]*?)</script>", html, re.I) if m.group(1).strip()]
    if not scripts:
        failures.append("No inline script block found")
    else:
        test_js = r"""
const fs = require('fs');
const html = fs.readFileSync(process.argv[1], 'utf8');
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(s => s.trim());
const code = scripts.join('\n');
new Function(code);

const sandbox = code.replace(/init\(\);\s*$/, '') + '\nreturn { sanitizePayload, safeImgUrl, esc, buildModel, getReels, buildCityMapSVG };';
const mockEl = () => ({ innerHTML:'', textContent:'', className:'', style:{}, dataset:{}, classList:{add(){},remove(){},toggle(){},contains(){return false;}}, addEventListener(){}, setAttribute(){}, getAttribute(){return null;}, querySelector(){return mockEl();}, querySelectorAll(){return [];}, getContext(){return {};}, appendChild(){}, focus(){}, click(){} });
const mockDoc = { documentElement:{classList:{toggle(){},contains(){return false;}}}, body:mockEl(), getElementById:()=>mockEl(), querySelector:()=>mockEl(), querySelectorAll:()=>[], addEventListener(){}, createElement:()=>mockEl() };
const mockWin = { localStorage:{getItem(){return null;},setItem(){}}, addEventListener(){}, scrollTo(){} };
const api = new Function('document','window','localStorage','navigator','requestAnimationFrame','setInterval','clearInterval','setTimeout','clearTimeout','btoa',sandbox)(
  mockDoc, mockWin, mockWin.localStorage, {}, ()=>{}, ()=>{}, ()=>{}, ()=>{}, ()=>{}, s => Buffer.from(s,'binary').toString('base64')
);

// Test malicious URLs rejected
for (const bad of ['javascript:alert(1)', 'http://evil.com/a.jpg', 'data:text/html;base64,PHNjcmlwdD4=', 'https://evil.com/" onclick="alert(1)']) {
  if (api.safeImgUrl(bad) !== '') { console.error('XSS FAIL: safeImgUrl accepted', bad); process.exit(2); }
}

// Test XSS payloads in movie title, cinema, userName, bookingId
const evilPayload = {
  meta: { userName: '<img src=x onerror=alert(1)>', city: 'Bengaluru"><svg onload=alert(1)>', year: 2026 },
  cinemaCoords: { "PVR's <script>alert(1)</script>": { lat: 12.97, lng: 77.59, area: "MG Road's" } },
  posters: { "O'Connor's <img src=x onerror=alert(1)>": "javascript:alert(1)" },
  orders: [{
    orderUid: 'ORD-01', source: 'bookmyshow', sourceLabel: 'BookMyShow', bookingId: 'SECRET_REAL_ID',
    movieTitle: "O'Connor's <img src=x onerror=alert(1)>", language: 'English', format: 'IMAX',
    genres: ['Thriller'], runtimeMin: 140, showDate: '2026-06-15', showDatePretty: '15 Jun 2026',
    showTime24: '19:30', showTimeDisplay: '07:30 PM', timeSlot: 'Evening Show', dayOfWeek: 'Monday',
    dayShort: 'Mon', isWeekend: false, monthNum: 6, monthName: 'June', monthShort: 'Jun',
    cinema: "PVR's <script>alert(1)</script>", screen: 'Audi 1', city: 'Bengaluru',
    seatTier: 'GOLD', seats: [{ raw: 'G7', tier: 'GOLD', row: 'G', number: 7, depth: 'Golden Middle', lateral: 'Center Sweet Spot', isGolden: true }],
    ticketCount: 1, ticketAmount: 400, convenienceFee: 40, discount: 0, amountPaid: 440
  }]
};
const clean = api.sanitizePayload(evilPayload);
if (clean.orders[0].bookingId === 'SECRET_REAL_ID') { console.error('PII FAIL: bookingId not scrubbed'); process.exit(3); }
if (Object.keys(clean.posters).length !== 0) { console.error('XSS FAIL: javascript poster URL survived'); process.exit(4); }
console.log('NODE_XSS_AND_SYNTAX_OK');
"""
        proc = subprocess.run(["node", "-e", test_js, str(target)], capture_output=True, text=True)
        if proc.returncode != 0 or "NODE_XSS_AND_SYNTAX_OK" not in proc.stdout:
            failures.append(f"Node JS/XSS audit failed: {proc.stderr.strip() or proc.stdout.strip()}")

    return failures


def check_repo_hygiene() -> list[str]:
    failures: list[str] = []
    tracked_candidates = [
        ROOT / "README.md",
        ROOT / "RUN.md",
        ROOT / "PROMPT.md",
        ROOT / "SECURITY.md",
        ROOT / "build_wrapped.py",
        ROOT / "build_html.py",
        ROOT / "template.html",
        ROOT / "schema.py",
        ROOT / "demo" / "demo_2026.json",
    ]
    for f in tracked_candidates:
        if not f.exists():
            continue
        txt = f.read_text(encoding="utf-8")
        if "/home/antigravity" in txt or "/opt/antigravity" in txt:
            failures.append(f"Internal VM path found in {f.name}")
        if re.search(r"\bWQSFKPG\b", txt):
            failures.append(f"Real BookMyShow booking ID found in {f.name}")
    return failures


def main() -> None:
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else (ROOT / "docs" / "index.html")
    if not target.exists():
        print(f"ERROR: target file not found: {target}")
        sys.exit(1)

    errs = check_html(target) + check_repo_hygiene()
    if errs:
        print("SECURITY CHECK FAILED:")
        for e in errs:
            print("  -", e)
        sys.exit(1)
    print(f"SECURITY CHECK PASSED: {target} ({target.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
