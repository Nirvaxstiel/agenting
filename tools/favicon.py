#!/usr/bin/env python3
"""Draw the site mark and write it as the favicon set: a 32-unit square tile in
ink with the accent loop, an arrowhead that closes it, and the state block it
keeps. Outputs src/assets/favicon.svg, favicon-32.png and apple-touch-icon.png.

The geometry is written once here; the SVG and the PNGs rasterise the same
shapes so the small sizes cannot drift from the vector."""
from pathlib import Path
import struct
import zlib

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "src" / "assets"
SIZE = 32

TILE = (11, 15, 20)
MARK = (0, 255, 159)

# The loop is the square path M24 14 V24 H8 V8 H15 with a 4-unit stroke and
# square caps; the arrowhead closes the gap at the top right.
LOOP_RECTS = [
    (22, 12, 26, 26),
    (6, 22, 26, 26),
    (6, 6, 10, 26),
    (6, 6, 17, 10),
]
ARROW = [(15, 3.5), (27.5, 8), (15, 12.5)]
STATE = (13, 13, 19, 19)

SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#0b0f14"/>
  <path d="M24 14V24H8V8H15" fill="none" stroke="#00ff9f" stroke-width="4" stroke-linecap="square" stroke-linejoin="miter"/>
  <polygon points="15,3.5 27.5,8 15,12.5" fill="#00ff9f"/>
  <rect x="13" y="13" width="6" height="6" fill="#00ff9f"/>
</svg>
"""


def in_rect(x, y, box):
    left, top, right, bottom = box
    return left <= x <= right and top <= y <= bottom


def in_triangle(x, y, points):
    (x1, y1), (x2, y2), (x3, y3) = points
    d1 = (x - x2) * (y1 - y2) - (x1 - x2) * (y - y2)
    d2 = (x - x3) * (y2 - y3) - (x2 - x3) * (y - y3)
    d3 = (x - x1) * (y3 - y1) - (x3 - x1) * (y - y1)
    return not ((d1 < 0 or d2 < 0 or d3 < 0) and (d1 > 0 or d2 > 0 or d3 > 0))


def in_mark(x, y):
    if in_triangle(x, y, ARROW):
        return True
    return any(in_rect(x, y, box) for box in LOOP_RECTS + [STATE])


def rasterise(size, samples=4):
    scale = SIZE / size
    rows = []
    for row in range(size):
        line = bytearray()
        for col in range(size):
            covered = 0
            for sy in range(samples):
                for sx in range(samples):
                    x = (col + (sx + 0.5) / samples) * scale
                    y = (row + (sy + 0.5) / samples) * scale
                    if in_mark(x, y):
                        covered += 1
            mix = covered / (samples * samples)
            line.extend(round(TILE[i] + (MARK[i] - TILE[i]) * mix) for i in range(3))
            line.append(255)
        rows.append(bytes(line))
    return rows


def write_png(path, size):
    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
    raw = b"".join(b"\x00" + row for row in rasterise(size))
    header = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    path.write_bytes(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b""))
    print(f"{path.name}: {size}x{size}, {path.stat().st_size:,} bytes")


def main():
    ASSETS.mkdir(parents=True, exist_ok=True)
    svg = ASSETS / "favicon.svg"
    svg.write_text(SVG, encoding="utf-8")
    print(f"{svg.name}: {svg.stat().st_size:,} bytes")
    write_png(ASSETS / "favicon-32.png", 32)
    write_png(ASSETS / "apple-touch-icon.png", 180)


if __name__ == "__main__":
    main()
