"""Compile template.html + static CSS + wrapped JSON into self-contained HTML and runtime engine.

Supports:
- Public preview + hosted LLM engine (`--demo` -> `index.html`, `docs/index.html`, `engine/curtain-raiser.css`, `engine/curtain-raiser.js`)
- Personal standalone offline wrap (`--input data/wrapped_2026.json --out dist/curtain_raiser_2026.html`)
"""

from __future__ import annotations

import argparse
import html as html_lib
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
TEMPLATE = ROOT / "template.html"
STATIC_CSS = ROOT / "assets" / "static_utilities.css"
SITE_BASE = "https://rohithraj.github.io/curtain-raiser"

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


def build_engine_assets() -> None:
    """Export engine/curtain-raiser.css and self-mounting engine/curtain-raiser.js from template.html."""
    tpl = TEMPLATE.read_text(encoding="utf-8")
    tw = STATIC_CSS.read_text(encoding="utf-8") if STATIC_CSS.exists() else ""

    styles = re.findall(r"<style(?:\s+[^>]*)?>([\s\S]*?)</style>", tpl)
    assert len(styles) >= 2, "Expected static CSS + custom design tokens <style> blocks in template.html"
    custom_css = styles[1].strip()

    body_m = re.search(r"<body>([\s\S]*?)<script>([\s\S]*?)</script>\s*</body>", tpl)
    assert body_m, "Could not split body markup and script block in template.html"
    body_markup = body_m.group(1).strip()
    script_body = body_m.group(2).strip()

    # Replace __WRAPPED_DATA__ with window.CURTAIN_RAISER_DATA and enable live HD poster lookup in hosted engine
    assert "let RAW = __WRAPPED_DATA__;" in script_body, "Expected `let RAW = __WRAPPED_DATA__;` in template.html"
    assert "__LIVE_POSTERS__" in script_body, "Expected `__LIVE_POSTERS__` placeholder in template.html"
    engine_script = (
        script_body.replace(
            "let RAW = __WRAPPED_DATA__;",
            "let RAW = (typeof window !== 'undefined' && window.CURTAIN_RAISER_DATA) ? window.CURTAIN_RAISER_DATA : { meta: {}, orders: [] };",
            1,
        ).replace("__LIVE_POSTERS__", "true", 1)
    )

    eng_dir = ROOT / "engine"
    eng_dir.mkdir(exist_ok=True)

    css_out = eng_dir / "curtain-raiser.css"
    css_out.write_text(tw.strip() + "\n\n" + custom_css + "\n", encoding="utf-8")

    # Self-mounting IIFE: injects the exact UI shell into #curtain-raiser-root (or document.body) and boots init()
    markup_json = json.dumps(body_markup, ensure_ascii=False)
    js_wrapper = (
        "/* Curtain Raiser 2026 Engine - client-side renderer with read-only public poster resolution (zero user PII sent) */\n"
        "(function () {\n"
        "  'use strict';\n"
        f"  const SHELL_HTML = {markup_json};\n"
        "  let mounted = false;\n"
        "  function mountCurtainRaiser() {\n"
        "    if (mounted) return;\n"
        "    if (!window.CURTAIN_RAISER_DATA || !Array.isArray(window.CURTAIN_RAISER_DATA.orders) || !window.CURTAIN_RAISER_DATA.orders.length) {\n"
        "      if (window.__CURTAIN_RAISER_DEFER_MOUNT) return;\n"
        "      const host = document.getElementById('curtain-raiser-root') || document.body;\n"
        "      host.innerHTML = '<div style=\"padding:32px;font-family:sans-serif;color:#141413;background:#F5F5F2;\">Missing window.CURTAIN_RAISER_DATA.orders</div>';\n"
        "      return;\n"
        "    }\n"
        "    mounted = true;\n"
        "    const host = document.getElementById('curtain-raiser-root') || document.body;\n"
        "    host.innerHTML = SHELL_HTML;\n"
        f"{engine_script}\n"
        "  }\n"
        "  window.__mountCurtainRaiser = mountCurtainRaiser;\n"
        "  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountCurtainRaiser);\n"
        "  else mountCurtainRaiser();\n"
        "})();\n"
    )
    js_out = eng_dir / "curtain-raiser.js"
    js_out.write_text(js_wrapper, encoding="utf-8")
    print(f"Built {css_out} ({len(css_out.read_bytes()) // 1024} KB)")
    print(f"Built {js_out} ({len(js_out.read_bytes()) // 1024} KB)")


def _build_social_meta(data: dict, demo_mode: bool) -> dict[str, str]:
    meta = data.get("meta") or {}
    year = int(meta.get("year") or 2026)
    site_base = str(meta.get("siteUrl") or SITE_BASE).rstrip("/")
    if not site_base.startswith("https://"):
        site_base = SITE_BASE

    if demo_mode:
        title = f"Curtain Raiser {year} — Your Personal Cinema Wrapped"
        desc = (
            f"Turn your {year} Gmail movie tickets (AMC, Fandango, Regal, Cinemark, BookMyShow, District & more) into a 9:16 vertical "
            "cinema reel, city theatre map, seat character & HD poster wall. 100% private."
        )
        og_url = f"{site_base}/"
        og_image = f"{site_base}/assets/og-preview.jpg"
        og_image_alt = f"Curtain Raiser {year} — Your Personal Cinema Wrapped preview"
    else:
        user = str(meta.get("userName") or "").strip()[:32]
        city = str(meta.get("city") or "").strip()[:32]
        orders = data.get("orders") or []
        unique_films = len({str(o.get("movieTitle") or "").strip() for o in orders if o.get("movieTitle")})
        screenings: dict[tuple, int] = {}
        for o in orders:
            key = (
                str(o.get("movieTitle") or ""),
                str(o.get("showDate") or ""),
                str(o.get("showTime24") or ""),
                str(o.get("cinema") or ""),
            )
            if key not in screenings:
                screenings[key] = int(o.get("runtimeMin") or 0)
        total_mins = sum(screenings.values())
        hrs, rem = divmod(total_mins, 60)
        owner_prefix = f"{user}'s " if user else "My "
        title = f"{owner_prefix}Curtain Raiser {year} — Cinema Wrapped"
        loc = f" in {city}" if city else ""
        desc = (
            f"{unique_films} films, {len(screenings)} screenings ({hrs}h {rem}m){loc} — "
            f"9:16 cinema reel, seat character, theatre map & {year} poster wall."
        )
        og_url = f"{site_base}/"
        custom_og = str(meta.get("ogImage") or "").strip()
        og_image = custom_og if custom_og.startswith("https://") else f"{site_base}/assets/og-poster.jpg"
        og_image_alt = f"{owner_prefix}Curtain Raiser {year} Cinema Poster Wall"

    def _esc(val: str) -> str:
        return (
            val.replace("&", "&amp;")
            .replace("<", "&lt;")
            .replace(">", "&gt;")
            .replace('"', "&quot;")
        )

    return {
        "__PAGE_TITLE__": _esc(title),
        "__OG_TITLE__": _esc(title),
        "__OG_DESCRIPTION__": _esc(desc),
        "__OG_URL__": _esc(og_url),
        "__OG_IMAGE__": _esc(og_image),
        "__OG_IMAGE_ALT__": _esc(og_image_alt),
    }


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
    assert "__LIVE_POSTERS__" in tpl, "Missing __LIVE_POSTERS__ placeholder in template.html"

    final_html = (
        tpl.replace("__CSP_CONTENT__", CSP_STRICT, 1)
        .replace("__STATIC_CSS__", css, 1)
        .replace("__WRAPPED_DATA__", payload, 1)
        .replace("__LIVE_POSTERS__", "false", 1)
    )
    for token, val in _build_social_meta(data, demo_mode=demo_mode).items():
        final_html = final_html.replace(token, val)

    output_html.parent.mkdir(parents=True, exist_ok=True)
    output_html.write_text(final_html, encoding="utf-8")
    print(f"Built {output_html} ({len(final_html) // 1024} KB, demo={demo_mode})")
    return output_html


def main() -> None:
    ap = argparse.ArgumentParser(description="Compile Curtain Raiser HTML and hosted LLM engine assets.")
    ap.add_argument("--demo", action="store_true", help="Build public preview (index.html + docs/index.html) and engine/ assets")
    ap.add_argument("--input", type=Path, default=None, help="Input wrapped JSON file")
    ap.add_argument("--out", type=Path, default=None, help="Output HTML path")
    args = ap.parse_args()

    if args.demo:
        inp = args.input or (ROOT / "demo" / "demo_2026.json")
        build_engine_assets()
        compile_html(inp, ROOT / "docs" / "index.html", demo_mode=True)
        compile_html(inp, ROOT / "index.html", demo_mode=True)
        poster_src = ROOT / "poster" / "index.html"
        if poster_src.exists():
            poster_dst = ROOT / "docs" / "poster" / "index.html"
            poster_dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(poster_src, poster_dst)
            print(f"Synced {poster_dst}")
        view_dir = ROOT / "view"
        if view_dir.exists():
            view_dst = ROOT / "docs" / "view"
            view_dst.mkdir(parents=True, exist_ok=True)
            for vf in ("index.html", "loader.js"):
                src_f = view_dir / vf
                if src_f.exists():
                    shutil.copy2(src_f, view_dst / vf)
                    print(f"Synced {view_dst / vf}")
    else:
        inp = args.input or (ROOT / "data" / "wrapped_2026.json")
        out = args.out or (ROOT / "dist" / "curtain_raiser_2026.html")
        compile_html(inp, out, demo_mode=False)


if __name__ == "__main__":
    main()
