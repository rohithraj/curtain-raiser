"""Compile template.html + static CSS + wrapped JSON into self-contained HTML.

Zero external scripts, strict Content-Security-Policy, supports both:
- Public preview website (`--demo` -> `docs/index.html`)
- Personal offline wrap (`--input data/wrapped_2026.json --out dist/curtain_raiser_2026.html`)
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
TEMPLATE = ROOT / "template.html"
STATIC_CSS = ROOT / "assets" / "static_utilities.css"

CSP_STRICT = (
    "default-src 'none'; "
    "script-src 'unsafe-inline'; "
    "style-src 'unsafe-inline'; "
    "img-src data: blob: https:; "
    "font-src data:; "
    "connect-src 'none'; "
    "base-uri 'none'; "
    "form-action 'none';"
)


def compile_html(input_json: Path, output_html: Path, demo_mode: bool = False, keep_booking_ids: bool = False) -> Path:
    data = json.loads(input_json.read_text(encoding="utf-8"))
    data.setdefault("meta", {})
    data["meta"]["isPublicDemo"] = bool(demo_mode)

    if not keep_booking_ids:
        for i, o in enumerate(data.get("orders", []), 1):
            o["bookingId"] = f"CR-{data['meta'].get('year', 2026)}-{i:02d}"

    tpl = TEMPLATE.read_text(encoding="utf-8")
    css = STATIC_CSS.read_text(encoding="utf-8") if STATIC_CSS.exists() else ""

    payload = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    assert "__WRAPPED_DATA__" in tpl, "Missing __WRAPPED_DATA__ placeholder in template.html"
    assert "__STATIC_CSS__" in tpl, "Missing __STATIC_CSS__ placeholder in template.html"
    assert "__CSP_CONTENT__" in tpl, "Missing __CSP_CONTENT__ placeholder in template.html"

    final_html = (
        tpl.replace("__CSP_CONTENT__", CSP_STRICT, 1)
        .replace("__STATIC_CSS__", css, 1)
        .replace("__WRAPPED_DATA__", payload, 1)
    )

    output_html.parent.mkdir(parents=True, exist_ok=True)
    output_html.write_text(final_html, encoding="utf-8")
    print(f"Built {output_html} ({len(final_html) // 1024} KB, demo={demo_mode})")
    return output_html


def main() -> None:
    ap = argparse.ArgumentParser(description="Compile Curtain Raiser HTML from JSON payload.")
    ap.add_argument("--demo", action="store_true", help="Build public GitHub Pages preview into docs/index.html")
    ap.add_argument("--input", type=Path, default=None, help="Input wrapped JSON file")
    ap.add_argument("--out", type=Path, default=None, help="Output HTML path")
    args = ap.parse_args()

    if args.demo:
        inp = args.input or (ROOT / "demo" / "demo_2026.json")
        out = args.out or (ROOT / "docs" / "index.html")
        compile_html(inp, out, demo_mode=True)
    else:
        inp = args.input or (ROOT / "data" / "wrapped_2026.json")
        out = args.out or (ROOT / "dist" / "curtain_raiser_2026.html")
        compile_html(inp, out, demo_mode=False)


if __name__ == "__main__":
    main()
