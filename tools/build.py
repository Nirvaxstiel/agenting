#!/usr/bin/env python3
"""Inline src/index.html, src/styles/*.css, src/js/*.js, src/content/*.html and
src/assets/* into dist/agenting.html. Fails on unknown keys, invalid data
registries, unresolved tokens, a slide missing its head attributes, a guide and
switch roster that differ, and a stylesheet or script left external."""
from pathlib import Path
from html import escape as escape_html
import base64
import json
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
CONTENT = SRC / "content"
MANIFEST = CONTENT / "slides.json"
COUNTS = CONTENT / "counts.json"
OUT = ROOT / "dist" / "agenting.html"
VERSION = ROOT / "dist" / "version.json"
LOG_DEPTH = 30
STATIC_ASSETS = ["favicon.svg", "favicon-32.png", "apple-touch-icon.png"]
IMAGE_MIME = {".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml"}
INCLUDE = re.compile(r"<!--@include:([^>]+?)-->")
LINK = re.compile(r'<link rel="stylesheet" href="([^"]+)">')
LINK_TAG = re.compile(r"<link\b[^>]*>")
ICON_REL = re.compile(r'\brel="(?:icon|apple-touch-icon)"')
ICON_HREF = re.compile(r'\bhref="(' + "|".join(re.escape(asset) for asset in STATIC_ASSETS) + r')"')
SCRIPT = re.compile(r'<script src="([^"]+)"></script>')
IMAGE = re.compile(r'(<img\b[^>]*?\ssrc=")(assets/[^"]+)(")')
FONT = re.compile(r'url\("?(assets/[^"\\)]+\.woff2)"?\)')
TOKEN = re.compile(r"\{\{(num|slide|Slide|pad|word|Word):([A-Za-z0-9_:-]+)\}\}")
JS_KEY = re.compile(r'"\{\{num:([A-Za-z0-9_-]+)\}\}"(\s*:)')
JS_NUM = re.compile(r'"\{\{num:([A-Za-z0-9_-]+)\}\}"')
ARTICLE = re.compile(r"<article\b([^>]*)>(.*?)</article>", re.S)
REF = re.compile(r"\{\{ref:([A-Za-z0-9_-]+)\|([^{}]*)\}\}")
GLYPH = re.compile(r"\{\{glyph:([a-z0-9-]+)\}\}")
# One catalogue of inline glyphs. The markup is the same 32x32 stroke drawing
# everywhere, so a change is made here and not in each slide.
GLYPH_SVG = '<svg class="glyph" viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">%s</svg>'
GLYPHS = {
    "doc": '<rect x="6" y="3" width="20" height="26" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="16" y="20" text-anchor="middle">{ }</text><path d="M11 25h10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "image": '<rect x="4" y="6" width="24" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="11" cy="12.5" r="2.2" fill="currentColor"/><path d="M6.5 23l6-6 4.5 4.5 3-3L25.5 23" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    "voice": '<path d="M4 16h3l2-7 3 14 3-11 3 8 2-4h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>',
    "folder": '<path d="M4 8h9l3 3h12v15H4z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    "file": '<path d="M8 4h11l5 5v19H8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M19 4v5h5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    "key": '<circle cx="10" cy="16" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M15 16h13M23 16v5M28 16v4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "lock": '<rect x="7" y="14" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11 14v-4a5 5 0 0 1 10 0v4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "eye": '<path d="M3 16c5-8 21-8 26 0-5 8-21 8-26 0Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="16" cy="16" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5 27L27 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "clock": '<circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 9v7l5 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "check": '<path d="M6 17l7 7L26 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    "hand": '<path d="M10 18V8a2 2 0 0 1 4 0v7M14 15V6a2 2 0 0 1 4 0v9M18 15V8a2 2 0 0 1 4 0v10a9 9 0 0 1-9 9 8 8 0 0 1-8-8v-5a2 2 0 0 1 4 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    "note": '<rect x="6" y="4" width="20" height="24" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 11h12M10 16h12M10 21h8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "search": '<circle cx="14" cy="14" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M20 20l8 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "person": '<circle cx="16" cy="10" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5 28a11 11 0 0 1 22 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "server": '<rect x="4" y="6" width="24" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="4" y="18" width="24" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="10" r="1.3" fill="currentColor"/><circle cx="9" cy="22" r="1.3" fill="currentColor"/>',
    "tool": '<circle cx="16" cy="16" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 4v4M16 24v4M4 16h4M24 16h4M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M24.5 7.5l-2.8 2.8M10.3 21.7l-2.8 2.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "mic": '<rect x="12" y="4" width="8" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 15a8 8 0 0 0 16 0M16 23v5M11 28h10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "chip": '<rect x="7" y="7" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 4v3M16 4v3M20 4v3M12 25v3M16 25v3M20 25v3M4 12h3M4 16h3M4 20h3M25 12h3M25 16h3M25 20h3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "speaker": '<path d="M5 12h6l7-6v20l-7-6H5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M22 12a6 6 0 0 1 0 8M25 9a10 10 0 0 1 0 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "disk": '<rect x="4" y="8" width="24" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="16" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/>',
    "mem": '<rect x="4" y="10" width="24" height="12" rx="1" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 22v4M13 22v4M19 22v4M24 22v4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "gauge": '<path d="M5 22a11 11 0 1 1 22 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M16 22l7-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
    "matrix": '<rect x="6" y="6" width="20" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16 6v20M6 16h20" fill="none" stroke="currentColor" stroke-width="1.6"/>',
}
ATTR_VALUE = re.compile(r'="[^"]*"')
ATTR_MARKUP = re.compile(r'="[^"]*<[A-Za-z/!][^"]*"')
GUIDES = CONTENT / "install.data.js"
GUIDE_OBJECT = re.compile(r"window\.DECK_GUIDES\s*=\s*(\{.*\})\s*;\s*$", re.S)
SWITCHES = CONTENT / "switch.data.js"
SWITCH_OBJECT = re.compile(r"window\.DECK_SWITCHES\s*=\s*(\{.*\})\s*;\s*$", re.S)
SCHOOLS = CONTENT / "schools.data.js"
SCHOOL_OBJECT = re.compile(r"window\.DECK_SCHOOLS\s*=\s*(\{.*\})\s*;\s*$", re.S)
SCHOOL_FIELDS = ("name", "fullName", "oneLine", "split", "suits", "why", "cost", "example", "source", "sourceLabel")
PROFILES = CONTENT / "profiles.data.js"
SECURITY = CONTENT / "security.data.js"
SECURITY_OBJECT = re.compile(r"window\.DECK_SECURITY\s*=\s*(\{.*\})\s*;\s*$", re.S)
PROFILE_OBJECT = re.compile(r"window\.DECK_PROFILES\s*=\s*(\{.*\})\s*;\s*$", re.S)
PROFILE_FIELDS = ("id", "name", "sentence", "description")
YEAR = re.compile(r"\b(?:19|20)\d{2}\b")
DATE = re.compile(r"^as of (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4}$")
# A shell command that stayed in prose instead of a step's commands list. The
# installer words, not the bare verbs, so a sentence can still say "install".
COMMANDISH = re.compile(
    r"(?i)\b(?:curl|wget|npm|npx|pnpm|yarn|brew|winget|scoop|choco|pip|pipx|apt-get|apt|dnf|apk|cargo|irm|iex)\b"
    r"|--cask|\|\s*(?:bash|sh|zsh|iex)\b"
)


class BuildError(Exception):
    pass


def inline_image(match):
    path = SRC / match.group(2)
    if not path.exists():
        return match.group(0)
    mime = IMAGE_MIME.get(path.suffix, "image/webp")
    encoded = base64.b64encode(path.read_bytes()).decode("ascii")
    return match.group(1) + f"data:{mime};base64," + encoded + match.group(3)


def inline_font(match):
    path = SRC / match.group(1)
    if not path.exists():
        return match.group(0)
    encoded = base64.b64encode(path.read_bytes()).decode("ascii")
    return 'url("data:font/woff2;base64,' + encoded + '")'


def read_source(relative_path):
    path = SRC / relative_path.strip()
    return path.read_text(encoding="utf-8") if path.exists() else ""


def load_manifest():
    if not MANIFEST.exists():
        raise BuildError(f"missing manifest: {MANIFEST}")
    try:
        manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise BuildError(f"slides.json is not valid JSON: {exc}")
    tracks = manifest.get("tracks")
    if not isinstance(tracks, list) or not tracks:
        raise BuildError("slides.json: 'tracks' must be a non-empty list")
    order = []
    seen_keys = set()
    track_ids = set()
    for track in tracks:
        track_id = track.get("id")
        source = track.get("source")
        groups = track.get("groups")
        if not track_id or not source or not isinstance(groups, list):
            raise BuildError("slides.json: each track needs id, source and groups")
        if track_id in track_ids:
            raise BuildError(f"slides.json: duplicate track id '{track_id}'")
        track_ids.add(track_id)
        if not (CONTENT / source).exists():
            raise BuildError(f"slides.json: source file '{source}' for track '{track_id}' not found")
        for group in groups:
            for key in group.get("slides", []):
                if key in seen_keys:
                    raise BuildError(f"slides.json: slide key '{key}' repeats")
                seen_keys.add(key)
                order.append((key, track_id, source))
    if not order:
        raise BuildError("slides.json: no slides declared")
    sub = manifest.get("sub", [])
    if not isinstance(sub, list) or any(not isinstance(key, str) for key in sub):
        raise BuildError("slides.json: 'sub' must be a list of slide keys")
    if len(set(sub)) != len(sub):
        raise BuildError("slides.json: 'sub' repeats a key")
    for key in sub:
        if key not in seen_keys:
            raise BuildError(f"slides.json: 'sub' names unknown slide key '{key}'")
    return tracks, order, sub


ONES = (
    "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
    "seventeen", "eighteen", "nineteen",
)
TENS = ("", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety")
DERIVED = (
    "slides", "script-lines", "loop-lines", "safeguard-layers",
    "messages", "harnesses", "settings", "interfaces", "questions",
)


def number_to_words(number):
    if isinstance(number, bool) or not isinstance(number, int) or number < 0 or number > 999:
        raise BuildError(f"count {number!r} is outside the spelling range 0..999")
    if number < 20:
        return ONES[number]
    if number < 100:
        tens, ones = divmod(number, 10)
        return TENS[tens] + ("-" + ONES[ones] if ones else "")
    hundreds, rest = divmod(number, 100)
    words = ONES[hundreds] + " hundred"
    if rest:
        words += " " + number_to_words(rest)
    return words


def load_counts():
    if not COUNTS.exists():
        raise BuildError(f"missing counts file: {COUNTS}")
    try:
        raw_counts = json.loads(COUNTS.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise BuildError(f"counts.json is not valid JSON: {exc}")
    if not isinstance(raw_counts, dict) or not raw_counts:
        raise BuildError("counts.json must be a non-empty object of name: number")
    counts = {}
    for name, value in raw_counts.items():
        if not re.fullmatch(r"[A-Za-z0-9_-]+", name):
            raise BuildError(f"counts.json: bad count name '{name}'")
        if isinstance(value, bool) or not isinstance(value, int) or value < 0:
            raise BuildError(f"counts.json: count '{name}' must be a non-negative integer")
        if name in DERIVED or name.startswith("track:"):
            raise BuildError(f"counts.json: count name '{name}' is reserved for a derived count")
        counts[name] = value
    required = ("files", "likely-moves", "left-for-review")
    missing = [name for name in required if name not in counts]
    if missing:
        raise BuildError("counts.json: missing count(s) for the move invariant: " + ", ".join(missing))
    if counts["likely-moves"] + counts["left-for-review"] != counts["files"]:
        raise BuildError(
            f"counts.json: likely-moves ({counts['likely-moves']}) + left-for-review "
            f"({counts['left-for-review']}) = {counts['likely-moves'] + counts['left-for-review']}, "
            f"but files is {counts['files']}"
        )
    return counts


def load_guides():
    if not GUIDES.exists():
        return None
    source_text = GUIDES.read_text(encoding="utf-8")
    match = GUIDE_OBJECT.search(source_text)
    if not match:
        raise BuildError("install.data.js: expected window.DECK_GUIDES = { ... };")
    try:
        guides = json.loads(match.group(1))
    except json.JSONDecodeError as exc:
        raise BuildError(f"install.data.js is not valid JSON: {exc}")
    for guide_id, guide in guides.items():
        steps = guide.get("steps")
        if not isinstance(steps, list) or not steps:
            raise BuildError(f"install.data.js: guide '{guide_id}' has no steps")
        for field in ("platform", "lookFor", "caveat"):
            command_match = COMMANDISH.search(guide.get(field, ""))
            if command_match:
                raise BuildError(
                    f"install.data.js: guide '{guide_id}': '{command_match.group(0)}' is a shell command in {field}; move it to a step's commands"
                )
        for field in ("website", "stepsPage"):
            if not str(guide.get(field, "")).startswith("https://"):
                raise BuildError(f"install.data.js: guide '{guide_id}' needs a {field} https link")
        for index, step in enumerate(steps, 1):
            where = f"install.data.js: guide '{guide_id}' step {index}"
            for field in ("label", "text"):
                if not isinstance(step.get(field), str) or not step[field].strip():
                    raise BuildError(f"{where}: missing {field}")
                command_match = COMMANDISH.search(step[field])
                if command_match:
                    raise BuildError(
                        f"{where}: '{command_match.group(0)}' is a shell command in {field}; move it to commands"
                    )
            for item in step.get("commands", []):
                if not (
                    isinstance(item, list)
                    and len(item) == 2
                    and all(isinstance(value, str) for value in item)
                    and item[1].strip()
                ):
                    raise BuildError(f"{where}: each command must be [when, command] with a non-empty command")
    return guides


def load_switches():
    if not SWITCHES.exists():
        return None
    source_text = SWITCHES.read_text(encoding="utf-8")
    match = SWITCH_OBJECT.search(source_text)
    if not match:
        raise BuildError("switch.data.js: expected window.DECK_SWITCHES = { ... };")
    try:
        switches_data = json.loads(match.group(1))
    except json.JSONDecodeError as exc:
        raise BuildError(f"switch.data.js is not valid JSON: {exc}")
    for harness_id, harness in switches_data.items():
        switches = harness.get("switches")
        if not isinstance(switches, list) or not switches:
            raise BuildError(f"switch.data.js: harness '{harness_id}' has no switches")
        for index, item in enumerate(switches, 1):
            where = f"switch.data.js: harness '{harness_id}' switch {index}"
            if not isinstance(item.get("name"), str) or not item["name"].strip():
                raise BuildError(f"{where}: missing name")
            if not any(isinstance(item.get(side), str) and item[side].strip() for side in ("ui", "cli")):
                raise BuildError(f"{where}: needs ui, cli or both")
            for field in ("name", "question", "ui", "cli"):
                command_match = COMMANDISH.search(item.get(field) or "")
                if command_match:
                    raise BuildError(
                        f"{where}: '{command_match.group(0)}' is a shell command in {field}; move it to commands"
                    )
            for side, lines in (item.get("commands") or {}).items():
                if side not in ("ui", "cli"):
                    raise BuildError(f"{where}: commands key '{side}' must be ui or cli")
                for pair in lines:
                    if not (
                        isinstance(pair, list)
                        and len(pair) == 2
                        and all(isinstance(value, str) for value in pair)
                        and pair[1].strip()
                    ):
                        raise BuildError(f"{where}: each {side} command must be [when, command]")
            if not str(item.get("source", "")).startswith("http"):
                raise BuildError(f"{where}: a source URL is required")
        start_here = harness.get("startHere")
        if not isinstance(start_here, dict):
            raise BuildError(f"switch.data.js: harness '{harness_id}' needs a startHere object")
        items = start_here.get("items")
        if not isinstance(items, list) or not items:
            raise BuildError(f"switch.data.js: harness '{harness_id}' startHere needs a non-empty items list")
        for index, option in enumerate(items, 1):
            where = f"switch.data.js: harness '{harness_id}' startHere {index}"
            if option.get("kind") not in ("official", "community"):
                raise BuildError(f"{where}: kind must be official or community")
            text = option.get("text")
            if not isinstance(text, str) or not text.strip():
                raise BuildError(f"{where}: missing text")
            command_match = COMMANDISH.search(text)
            if command_match:
                raise BuildError(
                    f"{where}: '{command_match.group(0)}' is a shell command in text; move it to commands"
                )
            if not str(option.get("source", "")).startswith("https://"):
                raise BuildError(f"{where}: startHere needs an https source URL")
            if not DATE.match(str(option.get("date", ""))):
                raise BuildError(
                    f"{where}: startHere needs a date like 'as of Dec 2026'"
                )
        # A snippet is a config file shown as a window: data lines, not prose,
        # so the shell-command scan does not apply to it.
        snippet = harness.get("snippet")
        if snippet is not None:
            where = f"switch.data.js: harness '{harness_id}' snippet"
            if not isinstance(snippet, dict):
                raise BuildError(f"{where}: must be an object")
            for field in ("title", "sub"):
                if not isinstance(snippet.get(field), str) or not snippet[field].strip():
                    raise BuildError(f"{where}: missing {field}")
            lines = snippet.get("lines")
            if not isinstance(lines, list) or not lines or not all(isinstance(line, str) for line in lines):
                raise BuildError(f"{where}: lines must be a non-empty list of strings")
        where_block = harness.get("where")
        if where_block is not None:
            where = f"switch.data.js: harness '{harness_id}' where"
            if not isinstance(where_block, dict):
                raise BuildError(f"{where}: must be an object")
            if not isinstance(where_block.get("app"), str) or not where_block["app"].strip():
                raise BuildError(f"{where}: missing app")
            files = where_block.get("files")
            if not isinstance(files, list) or not files:
                raise BuildError(f"{where}: files must be a non-empty list")
            for file_index, entry in enumerate(files, 1):
                file_where = f"{where} file {file_index}"
                if not isinstance(entry, dict):
                    raise BuildError(f"{file_where}: must be an object")
                for field in ("name", "macos", "linux", "windows"):
                    if not isinstance(entry.get(field), str) or not entry[field].strip():
                        raise BuildError(f"{file_where}: missing {field}")
            if not isinstance(where_block.get("note"), str) or not where_block["note"].strip():
                raise BuildError(f"{where}: missing note")
    return switches_data


def load_schools():
    if not SCHOOLS.exists():
        return None
    source_text = SCHOOLS.read_text(encoding="utf-8")
    match = SCHOOL_OBJECT.search(source_text)
    if not match:
        raise BuildError("schools.data.js: expected window.DECK_SCHOOLS = { ... };")
    try:
        schools = json.loads(match.group(1))
    except json.JSONDecodeError as exc:
        raise BuildError(f"schools.data.js is not valid JSON: {exc}")
    if not isinstance(schools, dict) or not schools:
        raise BuildError("schools.data.js: the registry must be a non-empty object")
    recommended = []
    for school_id, school in schools.items():
        if not isinstance(school, dict):
            raise BuildError(f"schools.data.js: school '{school_id}' must be an object")
        unknown = [key for key in school if key not in set(SCHOOL_FIELDS) | {"recommended"}]
        if unknown:
            raise BuildError(f"schools.data.js: school '{school_id}' has unknown field(s): {', '.join(unknown)}")
        expected = list(SCHOOL_FIELDS)
        if "recommended" in school:
            expected.insert(1, "recommended")
        if list(school.keys()) != expected:
            raise BuildError(f"schools.data.js: school '{school_id}' fields must be in the order {', '.join(expected)}")
        for field in SCHOOL_FIELDS:
            value = school.get(field)
            if not isinstance(value, str) or not value.strip():
                raise BuildError(f"schools.data.js: school '{school_id}' is missing {field}")
            if "{{" in value or "}}" in value:
                raise BuildError(f"schools.data.js: school '{school_id}' field '{field}' must not carry a token")
        if not school["source"].startswith("https://"):
            raise BuildError(f"schools.data.js: school '{school_id}' field 'source' must be an https URL")
        if not YEAR.search(school["example"]):
            raise BuildError(
                f"schools.data.js: school '{school_id}' field 'example' needs a date with a year (for example 'as of December 2026')"
            )
        if "recommended" in school:
            if school["recommended"] is not True:
                raise BuildError(f"schools.data.js: school '{school_id}' field 'recommended' must be true when present")
            recommended.append(school_id)
    if len(recommended) > 1:
        raise BuildError(
            "schools.data.js: 'recommended' may mark at most one school; found " + ", ".join(recommended)
        )
    return schools


def load_security():
    """The Security track registry: dated rows for filters, harnesses, scanners and
    studies, the ladder, the figures the prose reads, and the demo samples."""
    if not SECURITY.exists():
        raise BuildError("security.data.js: missing the security registry")
    source_text = SECURITY.read_text(encoding="utf-8")
    match = SECURITY_OBJECT.search(source_text)
    if not match:
        raise BuildError("security.data.js: expected window.DECK_SECURITY = { ... };")
    try:
        security = json.loads(match.group(1))
    except json.JSONDecodeError as exc:
        raise BuildError(f"security.data.js is not valid JSON: {exc}")
    if not isinstance(security, dict):
        raise BuildError("security.data.js: the registry must be an object")
    expected = ("date", "filters", "harnesses", "scanners", "studies", "ladder", "figures", "demo")
    unknown = sorted(set(security) - set(expected))
    if unknown:
        raise BuildError("security.data.js: unknown key(s): " + ", ".join(unknown))
    if not isinstance(security.get("date"), str) or not DATE.match(security["date"]):
        raise BuildError("security.data.js: date must look like 'as of Dec 2026'")
    sections = {
        "filters": ("name", "what", "limit"),
        "harnesses": ("control", "where", "catches", "misses"),
        "scanners": ("name", "method", "limit"),
        "studies": ("name", "date", "finding"),
    }
    for section, fields in sections.items():
        rows = security.get(section)
        if not isinstance(rows, list) or not rows:
            raise BuildError(f"security.data.js: '{section}' must be a non-empty list")
        for index, row in enumerate(rows, 1):
            where = f"security.data.js: {section} {index}"
            if not isinstance(row, dict):
                raise BuildError(f"{where}: must be an object")
            unknown_fields = sorted(set(row) - set(fields) - {"source"})
            if unknown_fields:
                raise BuildError(f"{where}: unknown field(s): {', '.join(unknown_fields)}")
            for field in fields + ("source",):
                value = row.get(field)
                if not isinstance(value, str) or not value.strip():
                    raise BuildError(f"{where}: missing {field}")
            if not row["source"].startswith("https://"):
                raise BuildError(f"{where}: source must be an https URL")
    ladder = security.get("ladder")
    if not isinstance(ladder, list) or not ladder:
        raise BuildError("security.data.js: 'ladder' must be a non-empty list")
    for index, rung in enumerate(ladder, 1):
        where = f"security.data.js: ladder {index}"
        if not isinstance(rung, dict) or sorted(rung) != ["backed", "promise", "rung"]:
            raise BuildError(f"{where}: needs rung, backed and promise")
        for field in ("rung", "backed", "promise"):
            if not isinstance(rung[field], str) or not rung[field].strip():
                raise BuildError(f"{where}: missing {field}")
    figures = security.get("figures")
    if not isinstance(figures, dict) or not figures:
        raise BuildError("security.data.js: 'figures' must be a non-empty object")
    for key, value in figures.items():
        if not re.fullmatch(r"[a-z0-9-]+", key):
            raise BuildError(f"security.data.js: figure key '{key}' must be lowercase letters, digits or hyphens")
        if not isinstance(value, str) or not value.strip():
            raise BuildError(f"security.data.js: figure '{key}' must be a non-empty string")
    demo = security.get("demo")
    if not isinstance(demo, dict):
        raise BuildError("security.data.js: 'demo' must be an object")
    if not isinstance(demo.get("note"), str) or not demo["note"].strip():
        raise BuildError("security.data.js: demo needs a note")
    rules = demo.get("rules")
    if not isinstance(rules, list) or not rules:
        raise BuildError("security.data.js: demo needs rules")
    rule_ids = set()
    for index, rule in enumerate(rules, 1):
        where = f"security.data.js: demo rule {index}"
        if not isinstance(rule, dict) or sorted(rule) != ["id", "label", "level"]:
            raise BuildError(f"{where}: needs id, label and level")
        if rule["level"] not in ("HIGH", "MEDIUM", "LOW"):
            raise BuildError(f"{where}: level must be HIGH, MEDIUM or LOW")
        if rule["id"] in rule_ids:
            raise BuildError(f"{where}: duplicate rule id '{rule['id']}'")
        rule_ids.add(rule["id"])
    samples = demo.get("samples")
    if not isinstance(samples, list) or not samples:
        raise BuildError("security.data.js: demo needs samples")
    for index, sample in enumerate(samples, 1):
        where = f"security.data.js: demo sample {index}"
        if not isinstance(sample, dict):
            raise BuildError(f"{where}: must be an object")
        for field in ("id", "name", "summary", "level", "verdict", "unchecked"):
            if not isinstance(sample.get(field), str) or not sample[field].strip():
                raise BuildError(f"{where}: missing {field}")
        if sample["level"] not in ("high", "medium", "low"):
            raise BuildError(f"{where}: level must be high, medium or low")
        hits = sample.get("hits")
        if not isinstance(hits, list):
            raise BuildError(f"{where}: hits must be a list")
        for hit_index, hit in enumerate(hits, 1):
            hit_where = f"{where} hit {hit_index}"
            if not isinstance(hit, dict) or sorted(hit) != ["file", "level", "line", "rule", "text"]:
                raise BuildError(f"{hit_where}: needs rule, level, file, line and text")
            if hit["rule"] not in rule_ids:
                raise BuildError(f"{hit_where}: rule '{hit['rule']}' is not in demo.rules")
            if not isinstance(hit["line"], int) or isinstance(hit["line"], bool):
                raise BuildError(f"{hit_where}: line must be an integer")
    return security


def load_profiles(paths):
    """The profile quiz registry: 11 profiles keyed by path id, 10 questions
    whose answer weights name those profiles, and every profile reachable from
    at least one answer."""
    if not PROFILES.exists():
        raise BuildError("profiles.data.js: missing the profile quiz registry")
    source_text = PROFILES.read_text(encoding="utf-8")
    match = PROFILE_OBJECT.search(source_text)
    if not match:
        raise BuildError("profiles.data.js: expected window.DECK_PROFILES = { ... };")
    try:
        profiles_data = json.loads(match.group(1))
    except json.JSONDecodeError as exc:
        raise BuildError(f"profiles.data.js is not valid JSON: {exc}")
    if not isinstance(profiles_data, dict):
        raise BuildError("profiles.data.js: the registry must be an object")
    unknown_keys = sorted(set(profiles_data) - {"profiles", "questions"})
    if unknown_keys:
        raise BuildError("profiles.data.js: unknown key(s): " + ", ".join(unknown_keys))
    profiles = profiles_data.get("profiles")
    if not isinstance(profiles, list) or not profiles:
        raise BuildError("profiles.data.js: 'profiles' must be a non-empty list")
    path_ids = {path["id"] for path in paths}
    seen_ids = []
    for index, profile in enumerate(profiles, 1):
        where = f"profiles.data.js: profile {index}"
        if not isinstance(profile, dict):
            raise BuildError(f"{where}: must be an object")
        unknown = sorted(set(profile) - set(PROFILE_FIELDS))
        if unknown:
            raise BuildError(f"{where}: unknown field(s): {', '.join(unknown)}")
        for field in PROFILE_FIELDS:
            value = profile.get(field)
            if not isinstance(value, str) or not value.strip():
                raise BuildError(f"{where}: missing {field}")
            if "{{" in value or "}}" in value:
                raise BuildError(f"{where}: field '{field}' must not carry a token")
        profile_id = profile["id"]
        if profile_id in seen_ids:
            raise BuildError(f"profiles.data.js: duplicate profile id '{profile_id}'")
        if profile_id not in path_ids:
            raise BuildError(f"{where}: id '{profile_id}' is not a path id in slides.json")
        seen_ids.append(profile_id)
    questions = profiles_data.get("questions")
    if not isinstance(questions, list) or not questions:
        raise BuildError("profiles.data.js: 'questions' must be a non-empty list")
    seen_questions = set()
    covered = set()
    for index, question in enumerate(questions, 1):
        where = f"profiles.data.js: question {index}"
        if not isinstance(question, dict):
            raise BuildError(f"{where}: must be an object")
        unknown = sorted(set(question) - {"id", "text", "answers"})
        if unknown:
            raise BuildError(f"{where}: unknown field(s): {', '.join(unknown)}")
        question_id = question.get("id")
        if not isinstance(question_id, str) or not re.fullmatch(r"[A-Za-z0-9_-]+", question_id):
            raise BuildError(f"{where}: id must be letters, digits, hyphens or underscores")
        if question_id in seen_questions:
            raise BuildError(f"profiles.data.js: duplicate question id '{question_id}'")
        seen_questions.add(question_id)
        text = question.get("text")
        if not isinstance(text, str) or not text.strip() or "{{" in text or "}}" in text:
            raise BuildError(f"{where}: missing text")
        answers = question.get("answers")
        if not isinstance(answers, list) or len(answers) < 2:
            raise BuildError(f"{where}: needs at least two answers")
        for answer_index, answer in enumerate(answers, 1):
            answer_where = f"{where} answer {answer_index}"
            if not isinstance(answer, dict):
                raise BuildError(f"{answer_where}: must be an object")
            unknown = sorted(set(answer) - {"text", "weights"})
            if unknown:
                raise BuildError(f"{answer_where}: unknown field(s): {', '.join(unknown)}")
            answer_text = answer.get("text")
            if not isinstance(answer_text, str) or not answer_text.strip() or "{{" in answer_text or "}}" in answer_text:
                raise BuildError(f"{answer_where}: missing text")
            weights = answer.get("weights")
            if not isinstance(weights, dict):
                raise BuildError(f"{answer_where}: needs a weights object")
            for profile_id, weight in weights.items():
                if profile_id not in seen_ids:
                    raise BuildError(f"{answer_where}: weight names unknown profile '{profile_id}'")
                if isinstance(weight, bool) or not isinstance(weight, int) or weight <= 0:
                    raise BuildError(f"{answer_where}: weight for '{profile_id}' must be a positive integer")
                covered.add(profile_id)
    missing = [profile_id for profile_id in seen_ids if profile_id not in covered]
    if missing:
        raise BuildError(
            "profiles.data.js: no answer weight reaches profile(s): " + ", ".join(missing)
        )
    return profiles_data


def load_labels(articles, indexes, counts):
    """Each <article> names itself with data-rail and data-note (short rail label
    and the one-line note under it), and carries the head fields the deck and
    the link tooltip read: data-title, data-subtitle and data-kicker. data-tip
    is optional."""
    labels = {}
    required = ("rail", "note", "title", "subtitle", "kicker")
    for key, article in articles.items():
        head = article.split(">", 1)[0]
        values = {}
        for name in required:
            match = re.search(r'\bdata-' + name + r'="([^"]*)"', head)
            values[name] = match.group(1) if match else ""
        where = f"slide '{key}'"
        for name in required:
            if not values[name].strip():
                raise BuildError(f"{where}: needs data-{name} on its <article>")
        labels[key] = {
            "rail": resolve_text(values["rail"], indexes, counts, where),
            "note": resolve_text(values["note"], indexes, counts, where),
        }
    seen_slugs = {}
    for key, value in labels.items():
        slug = value["rail"].strip().lower()
        if slug in seen_slugs:
            raise BuildError(f"slides '{seen_slugs[slug]}' and '{key}' share the rail label '{value['rail']}'")
        seen_slugs[slug] = key
    return labels


def track_note(track, indexes, counts, field="note"):
    note = track.get(field) or track.get("note")
    if not isinstance(note, str) or not note.strip():
        raise BuildError(f"slides.json: track '{track.get('id')}' needs a note")
    return resolve_text(note, indexes, counts, f"slides.json track '{track['id']}'")


def load_paths(order):
    try:
        manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise BuildError(f"slides.json is not valid JSON: {exc}")
    raw_paths = manifest.get("paths")
    if not isinstance(raw_paths, list) or not raw_paths:
        raise BuildError("slides.json: 'paths' must be a non-empty list")
    indexes = {key: i for i, (key, _, _) in enumerate(order)}
    all_keys = [key for key, _, _ in order]
    paths = []
    seen_ids = set()
    for raw in raw_paths:
        if not isinstance(raw, dict):
            raise BuildError("slides.json: each path must be an object")
        path_id = raw.get("id")
        if not isinstance(path_id, str) or not path_id.strip():
            raise BuildError("slides.json: every path needs an id")
        if path_id in seen_ids:
            raise BuildError(f"slides.json: duplicate path id '{path_id}'")
        seen_ids.add(path_id)
        for field in ("name", "sentence"):
            if not isinstance(raw.get(field), str) or not raw.get(field).strip():
                raise BuildError(f"slides.json: path '{path_id}' needs a {field}")
        if raw.get("all"):
            if "keys" in raw:
                raise BuildError(f"slides.json: path '{path_id}' takes all or keys, not both")
            if path_id != "whole":
                raise BuildError(f"slides.json: path '{path_id}' cannot use all; only 'whole' covers every slide")
            keys = all_keys
        else:
            keys = raw.get("keys")
            if not isinstance(keys, list) or not keys:
                raise BuildError(f"slides.json: path '{path_id}' needs a non-empty keys list")
            if len(set(keys)) != len(keys):
                raise BuildError(f"slides.json: path '{path_id}' repeats a key")
            for key in keys:
                if not isinstance(key, str) or key not in indexes:
                    raise BuildError(f"slides.json: path '{path_id}' names unknown slide key '{key}'")
        if path_id == "whole" and keys != all_keys:
            raise BuildError("slides.json: path 'whole' must include every slide in manifest order")
        paths.append({
            "id": path_id,
            "name": raw["name"],
            "sentence": raw["sentence"],
            "items": [indexes[key] for key in keys],
        })
    if "whole" not in seen_ids:
        raise BuildError("slides.json: paths must include the default path 'whole'")
    return paths


def paths_js(paths):
    return "window.DECK_PATHS = " + json.dumps(paths, ensure_ascii=False, indent=2) + ";"


def nav_js(tracks, labels, indexes, counts, sub):
    track_entries = []
    for track_index, track in enumerate(tracks):
        groups = []
        for group_index, group in enumerate(track["groups"]):
            items = []
            for key in group["slides"]:
                item = [indexes[key], labels[key]["rail"], labels[key]["note"]]
                if key in sub:
                    item.append(1)
                items.append(item)
            entry = {"name": group["name"], "items": items}
            if track_index == 0 and group_index == 0:
                entry["route"] = True
            groups.append(entry)
        track_entries.append({
            "track": track["id"],
            "label": track["label"],
            "note": track_note(track, indexes, counts),
            "groups": groups,
        })
    return "window.DECK_NAV = " + json.dumps(track_entries, ensure_ascii=False, indent=2) + ";"


def count_markup(articles, key, pattern, label):
    if key not in articles:
        raise BuildError(f"derived count '{label}': slide key '{key}' not found")
    return len(re.findall(pattern, articles[key]))


def build_counts(base_counts, tracks, order, articles, guides, switches, profiles):
    counts = dict(base_counts)
    counts["slides"] = len(order)
    for track in tracks:
        counts[f"track:{track['id']}"] = sum(1 for _, track_id, _ in order if track_id == track["id"])
    counts["script-lines"] = count_markup(
        articles, "whole-program", r'<div class="code-line[\s"]', "script-lines"
    )
    counts["loop-lines"] = count_markup(
        articles, "loop", r'<div class="code-line is-focus"', "loop-lines"
    )
    counts["safeguard-layers"] = count_markup(
        articles, "safeguards", r'<div class="step-row layer-row[\s"]', "safeguard-layers"
    )
    counts["interfaces"] = count_markup(
        articles, "places", r'<figure class="iface\s', "interfaces"
    )
    if not guides:
        raise BuildError("derived count 'harnesses': install.data.js has no guides")
    counts["harnesses"] = len(guides)
    if not switches:
        raise BuildError("derived count 'settings': switch.data.js has no harnesses")
    switch_counts = {harness_id: len(harness.get("switches") or []) for harness_id, harness in switches.items()}
    if len(set(switch_counts.values())) != 1:
        raise BuildError(
            "derived count 'settings': harnesses have different switch counts ("
            + ", ".join(f"{key} {value}" for key, value in switch_counts.items())
            + "); update the prose and the registry together"
        )
    counts["settings"] = next(iter(switch_counts.values()))
    if "context-grows" not in articles:
        raise BuildError("derived count 'messages': slide key 'context-grows' not found")
    turns = re.findall(r"turn\s+\d+\s+(\d+)\s+messages", articles["context-grows"])
    if not turns:
        raise BuildError("derived count 'messages': no 'turn N M messages' line in context-grows")
    counts["messages"] = int(turns[-1])
    counts["questions"] = len(profiles["questions"])
    return counts


def resolve_count(name, counts, where):
    if name in counts:
        return counts[name]
    if name.startswith("track:"):
        raise BuildError(f"{where}: unknown track id '{name.split(':', 1)[1]}' in count token")
    raise BuildError(f"{where}: unknown count name '{name}'")


def collect_articles(source, track_id):
    text = read_source(f"content/{source}")
    articles = {}
    seen = 0
    for match in ARTICLE.finditer(text):
        seen += 1
        attrs = match.group(1)
        key_match = re.search(r'\bdata-key="([^"]*)"', attrs)
        if not key_match or not key_match.group(1):
            raise BuildError(f"{source}: article {seen} has no data-key")
        key = key_match.group(1)
        if key in articles:
            raise BuildError(f"{source}: slide key '{key}' repeats")
        cleaned_attrs = re.sub(r'\s+data-(?:slide|track)="[^"]*"', "", attrs)
        body = "<article" + cleaned_attrs + ">" + match.group(2) + "</article>"
        articles[key] = body
    return articles


def resolve_text(text, indexes, counts, where):
    def replace_token(match):
        kind, key = match.group(1), match.group(2)
        if kind == "word":
            return number_to_words(resolve_count(key, counts, where))
        if kind == "Word":
            return number_to_words(resolve_count(key, counts, where)).capitalize()
        if kind == "num" and (key in counts or key.startswith("track:")):
            return str(resolve_count(key, counts, where))
        if key not in indexes:
            raise BuildError(f"{where}: unknown slide key '{key}'")
        number = indexes[key]
        if kind == "num":
            return str(number)
        if kind == "pad":
            return f"{number:02d}"
        if kind == "slide":
            return f"slide {number}"
        return f"Slide {number}"
    return TOKEN.sub(replace_token, text)


def check_ref_in_attribute(text, where):
    """A {{ref:}} token expands to an anchor, and the anchor's quotes would
    close the attribute it sits in; the build refuses the token at its source."""
    for match in ATTR_VALUE.finditer(text):
        if "{{ref:" in match.group(0):
            raise BuildError(
                f"{where}: a {{{{ref:}}}} token inside an attribute value would inject markup; write plain text there: {match.group(0)[:70]}"
            )


def check_no_markup_in_attributes(text, where):
    match = ATTR_MARKUP.search(text)
    if match:
        raise BuildError(f"{where}: markup inside an attribute value: {match.group(0)[:90]}")


def resolve_html(text, indexes, counts, where, refs=None):
    check_ref_in_attribute(text, where)
    def ref_repl(match):
        key, label = match.group(1), match.group(2)
        if key not in indexes:
            raise BuildError(f"{where}: unknown slide key '{key}' in ref token")
        number = indexes[key]
        if refs is not None:
            refs[key] = refs.get(key, 0) + 1
        return f'<a class="kw ref" data-go="{number}" href="#slide-{number}">{escape_html(label, quote=False)}</a>'
    text = REF.sub(ref_repl, text)
    def glyph_repl(match):
        name = match.group(1)
        if name not in GLYPHS:
            raise BuildError(f"{where}: unknown glyph '{name}' in glyph token")
        return GLYPH_SVG % GLYPHS[name]
    text = GLYPH.sub(glyph_repl, text)
    return resolve_text(text, indexes, counts, where)


def resolve_js(text, indexes, counts, where):
    def key_repl(match):
        key = match.group(1)
        if key not in indexes:
            raise BuildError(f"{where}: unknown slide key '{key}'")
        return '"%d"%s' % (indexes[key], match.group(2))

    def num_repl(match):
        key = match.group(1)
        if key not in indexes:
            raise BuildError(f"{where}: unknown slide key '{key}'")
        return str(indexes[key])

    text = JS_KEY.sub(key_repl, text)
    text = JS_NUM.sub(num_repl, text)
    return resolve_text(text, indexes, counts, where)


def git_log(commit_count):
    """The last commits that changed the page, newest first, or None outside a checkout."""
    try:
        done = subprocess.run(
            ["git", "log", f"-{commit_count}", "--pretty=format:%h%x1f%s", "--", "src", "tools"],
            cwd=ROOT, capture_output=True, text=True, check=True,
        )
    except (OSError, subprocess.CalledProcessError):
        return None
    entries = []
    for line in done.stdout.splitlines():
        sha, sep, subject = line.partition("\x1f")
        if sep:
            entries.append({"sha": sha, "subject": subject})
    return entries or None


def icon_links(source_html):
    """The icon <link> tags index.html declares; every other <link> must be inlined."""
    return {
        tag for tag in LINK_TAG.findall(source_html)
        if ICON_REL.search(tag) and ICON_HREF.search(tag)
    }


SCRIPT_TAG = re.compile(r"<script\b[^>]*\bsrc=")
STYLES_HREF = re.compile(r"""href=["']styles/""")


def check_inlined_output(html, allowed_links):
    leaks = []
    if SCRIPT_TAG.search(html):
        leaks.append("a <script src=> tag")
    if STYLES_HREF.search(html):
        leaks.append("a stylesheet href")
    stray_links = [tag for tag in LINK_TAG.findall(html) if tag not in allowed_links]
    if stray_links:
        leaks.append("a <link> not inlined: " + stray_links[0])
    if leaks:
        raise BuildError("output still points at external files: " + "; ".join(leaks))


def check_roster(guides, switches):
    """install.data.js and switch.data.js describe one harness roster; a rename
    in one registry must be a rename in the other."""
    if not guides or not switches:
        return
    only_guides = sorted(set(guides) - set(switches))
    only_switches = sorted(set(switches) - set(guides))
    if only_guides or only_switches:
        raise BuildError(
            "harness roster differs: install.data.js only ("
            + (", ".join(only_guides) or "none") + "), switch.data.js only ("
            + (", ".join(only_switches) or "none") + ")"
        )


def main():
    verbose = "--verbose" in sys.argv[1:]
    tracks, order, sub = load_manifest()
    base_counts = load_counts()
    indexes = {key: i for i, (key, _, _) in enumerate(order)}

    articles = {}
    for track in tracks:
        found_articles = collect_articles(track["source"], track["id"])
        for key in found_articles:
            if key in articles:
                raise BuildError(f"{track['source']}: slide key '{key}' repeats")
            if key not in indexes:
                raise BuildError(f"{track['source']}: article key '{key}' is not in slides.json")
        articles.update(found_articles)

    guides = load_guides()
    switches = load_switches()
    check_roster(guides, switches)
    load_schools()
    load_security()
    paths = load_paths(order)
    profiles = load_profiles(paths)
    counts = build_counts(base_counts, tracks, order, articles, guides, switches, profiles)
    labels = load_labels(articles, indexes, counts)

    slides_html = []
    refs_by_slide = {}
    for i, (key, track_id, source) in enumerate(order):
        if key not in articles:
            raise BuildError(f"slides.json: manifest key '{key}' has no article in {source}")
        attrs_and_body = articles[key]
        attrs, body = attrs_and_body.split(">", 1)
        attrs = re.sub(r'\s+data-(?:slide|track|rail|note|map)="[^"]*"', "", attrs)
        tag = f'{attrs} data-slide="{i}" data-track="{track_id}">'
        article = tag + body
        ref_counts = {}
        slides_html.append(resolve_html(article, indexes, counts, source, ref_counts))
        refs_by_slide[key] = ref_counts

    empty_refs = [key for key, _, _ in order if not refs_by_slide.get(key)]
    if empty_refs:
        raise BuildError("article has no ref tokens: " + ", ".join(empty_refs))

    if any("<!--@index-->" in html_piece for html_piece in slides_html):
        raise BuildError(
            "the <!--@index--> marker was removed with the generated index; "
            "the contents rail lists every slide"
        )

    refs_js = ["window.DECK_REFS = {"]
    for key, _, _ in order:
        items = ", ".join(f'["{ref_key}", {ref_count}]' for ref_key, ref_count in refs_by_slide[key].items())
        refs_js.append(f'  "{key}": [{items}],')
    refs_js.append("};")
    refs_block = (
        "<script>\n" + "\n".join(refs_js) + "\n"
        + nav_js(tracks, labels, indexes, counts, sub) + "\n"
        + paths_js(paths) + "\n</script>"
    )

    source_html = read_source("index.html")
    html = source_html
    if "<!--@slides-->" not in html:
        raise BuildError("index.html: <!--@slides--> marker not found")
    if "<!--@refs-->" not in html:
        raise BuildError("index.html: <!--@refs--> marker not found")
    if "<!--@build-->" not in html:
        raise BuildError("index.html: <!--@build--> marker not found")
    stamp = git_log(LOG_DEPTH)
    build_block = ""
    if stamp:
        build_block = "<script>\nwindow.DECK_BUILD = " + json.dumps({"sha": stamp[0]["sha"]}) + ";\n</script>"
    html = html.replace("<!--@build-->", build_block)
    html = html.replace("<!--@refs-->", refs_block)
    html = html.replace("<!--@slides-->", "\n".join(slides_html))
    html = resolve_html(html, indexes, counts, "index.html")
    html = INCLUDE.sub(lambda match: read_source(match.group(1)), html)
    html = LINK.sub(lambda match: "<style>\n" + read_source(match.group(1)) + "\n</style>", html)
    html = SCRIPT.sub(
        lambda match: "<script>\n" + resolve_js(read_source(match.group(1)), indexes, counts, match.group(1)) + "\n</script>",
        html,
    )
    html = IMAGE.sub(inline_image, html)
    html = FONT.sub(inline_font, html)
    check_inlined_output(html, icon_links(source_html))
    check_no_markup_in_attributes(html, "dist/agenting.html")

    leftover = TOKEN.findall(html)
    if leftover:
        raise BuildError(f"unresolved tokens in output: {leftover[:5]}")
    if "{{ref:" in html:
        raise BuildError("unresolved ref token in output")
    if "{{" in html and ("slide:" in html or "num:" in html or "word:" in html or "Word:" in html):
        raise BuildError("unresolved slide or count token in output")

    OUT.parent.mkdir(parents=True, exist_ok=True)
    with open(OUT, "w", encoding="utf-8", newline="") as output_file:
        output_file.write(html)
    for name in STATIC_ASSETS:
        (OUT.parent / name).write_bytes((SRC / "assets" / name).read_bytes())
    version = {"sha": stamp[0]["sha"] if stamp else None, "log": stamp or []}
    with open(VERSION, "w", encoding="utf-8", newline="") as version_file:
        version_file.write(json.dumps(version) + "\n")
    print(f"{OUT.name}: {len(html):,} bytes, {len(order)} slides -> {OUT}")
    print(f"{VERSION.name}: {len(version['log'])} commits, head {version['sha'] or 'no git stamp'}")
    if verbose:
        for key, _, _ in order:
            ref_counts = refs_by_slide[key]
            print(f"refs: {key}: {len(ref_counts)} distinct, {sum(ref_counts.values())} mentions")


if __name__ == "__main__":
    try:
        main()
    except BuildError as exc:
        print(f"build failed: {exc}", file=sys.stderr)
        sys.exit(1)
