#!/usr/bin/env python3
"""Inline the split source into one transferable HTML file.

Source layout:
  src/index.html       shell with <!--@include:path--> markers, <link> and <script src> tags
  src/styles/*.css     tokens, shell, components, palette, responsive, tracks, experiments
  src/js/*.js          engine, router, palette, boot
  src/content/*        per-track markup fragments and data objects
  src/assets/*         images and the woff2 body font, base64-inlined into data URIs

Run:  python tools/build.py   ->   dist/agenting.html
"""
from pathlib import Path
import base64
import re

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
OUT = ROOT / "dist" / "agenting.html"
INCLUDE = re.compile(r"<!--@include:([^>]+?)-->")
LINK = re.compile(r'<link rel="stylesheet" href="([^"]+)">')
SCRIPT = re.compile(r'<script src="([^"]+)"></script>')
IMAGE = re.compile(r'(<img\b[^>]*?\ssrc=")(assets/[^"]+)(")')
FONT = re.compile(r'url\("?(assets/[^")]+\.woff2)"?\)')


def inline_image(match):
    path = SRC / match.group(2)
    if not path.exists():
        return match.group(0)
    encoded = base64.b64encode(path.read_bytes()).decode("ascii")
    return match.group(1) + "data:image/webp;base64," + encoded + match.group(3)


def inline_font(match):
    path = SRC / match.group(1)
    if not path.exists():
        return match.group(0)
    encoded = base64.b64encode(path.read_bytes()).decode("ascii")
    return 'url("data:font/woff2;base64,' + encoded + '")'


def read(rel):
    path = SRC / rel.strip()
    return path.read_text(encoding="utf-8") if path.exists() else ""


def main():
    html = read("index.html")
    html = INCLUDE.sub(lambda m: read(m.group(1)), html)
    html = LINK.sub(lambda m: "<style>\n" + read(m.group(1)) + "\n</style>", html)
    html = SCRIPT.sub(lambda m: "<script>\n" + read(m.group(1)) + "\n</script>", html)
    html = IMAGE.sub(inline_image, html)
    html = FONT.sub(inline_font, html)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(html, encoding="utf-8")
    print(f"{OUT.name}: {len(html):,} bytes -> {OUT}")


if __name__ == "__main__":
    main()
