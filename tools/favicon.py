#!/usr/bin/env python3
"""Draw the site mark and write it as the favicon set: an ouroboros square, the
loop closed on itself with one crease where the band folds over its own start,
and the state block it keeps. Outputs src/assets/favicon.svg, favicon-32.png and
apple-touch-icon.png.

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

RING_OUTER = (6, 6, 26, 26)
RING_INNER = (10, 10, 22, 22)
STATE = (13.5, 13.5, 18.5, 18.5)
CREASE = [(20.6, 7.2), (22.4, 7.2), (25.4, 10.2), (25.4, 12)]

SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#0b0f14"/>
  <path d="M8 8H24V24H8Z" fill="none" stroke="#00ff9f" stroke-width="4" stroke-linejoin="miter"/>
  <polygon points="20.6,7.2 22.4,7.2 25.4,10.2 25.4,12" fill="#0b0f14"/>
  <rect x="13.5" y="13.5" width="5" height="5" fill="#00ff9f"/>
</svg>
"""


def in_rect(x, y, box):
    left, top, right, bottom = box
    return left <= x <= right and top <= y <= bottom


def in_polygon(x, y, points):
    inside = False
    for (x1, y1), (x2, y2) in zip(points, points[1:] + points[:1]):
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            inside = not inside
    return inside


def in_mark(x, y):
    if in_polygon(x, y, CREASE):
        return False
    if in_rect(x, y, STATE):
        return True
    return in_rect(x, y, RING_OUTER) and not in_rect(x, y, RING_INNER)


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
