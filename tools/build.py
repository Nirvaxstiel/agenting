#!/usr/bin/env python3
"""Inline the split source into one transferable HTML file.

Source layout:
  src/index.html       shell with <!--@slides--> and <link> / <script src> tags
  src/styles/*.css     tokens, shell, components, palette, responsive, tracks, runtime
  src/js/*.js          engine, router, palette, boot
  src/content/*        per-track markup fragments and data objects
  src/content/slides.json  the slide manifest: track order, groups and slide keys
  src/assets/*         images and the woff2 body font, base64-inlined into data URIs

The manifest defines the document structure. Each <article> carries data-key; the
build assigns data-slide (the article's zero-based index in manifest order) and
data-track (the manifest track id), and emits the articles in manifest order.
A slide's names live on its own <article>: data-rail (the short label in the rail
and the mobile list), data-note (the one-line note under it) and data-map (the
label in the whole-map index, defaulting to data-rail). window.DECK_NAV and the
whole-map index list are generated from the manifest plus those labels, so order
lives in slides.json only: <!--@index--> inside an article marks where the index
is inserted, and no nav list is kept by hand.
Cross-references are written as keys in the source and resolved to numbers here:
  {{slide:key}}   -> "slide 24"   (prose)
  {{Slide:key}}   -> "Slide 24"   (prose, sentence start)
  {{num:key}}     -> "24"         (attributes; in JS a quoted "{{num:key}}" becomes 24)
  {{pad:key}}     -> "00"         (zero-padded two-digit label)
  {{ref:key|text}} -> an inline keyword link to the slide, registered as a ref
                     for the current article (DECK_REFS drives the Related panel)

Counts live in src/content/counts.json, except derived ones: track:<id> and
slides come from the manifest, script-lines, loop-lines and safeguard-layers are
counted from the markup. Prose spells them out with:
  {{word:<name>}}       -> "twelve"
  {{Word:<name>}}       -> "Twelve"  (sentence start)
  {{num:<name>}}        -> "12"
  {{word:track:<id>}}   -> "eighteen"
  {{word:slides}}       -> "43"

Run:  python tools/build.py   ->   dist/agenting.html
"""
from pathlib import Path
from html import escape as escape_html
import base64
import json
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
CONTENT = SRC / "content"
MANIFEST = CONTENT / "slides.json"
COUNTS = CONTENT / "counts.json"
OUT = ROOT / "dist" / "agenting.html"
INCLUDE = re.compile(r"<!--@include:([^>]+?)-->")
LINK = re.compile(r'<link rel="stylesheet" href="([^"]+)">')
SCRIPT = re.compile(r'<script src="([^"]+)"></script>')
IMAGE = re.compile(r'(<img\b[^>]*?\ssrc=")(assets/[^"]+)(")')
FONT = re.compile(r'url\("?(assets/[^"\\)]+\.woff2)"?\)')
TOKEN = re.compile(r"\{\{(num|slide|Slide|pad|word|Word):([A-Za-z0-9_:-]+)\}\}")
JS_KEY = re.compile(r'"\{\{num:([A-Za-z0-9_-]+)\}\}"(\s*:)')
JS_NUM = re.compile(r'"\{\{num:([A-Za-z0-9_-]+)\}\}"')
ARTICLE = re.compile(r"<article\b([^>]*)>(.*?)</article>", re.S)
REF = re.compile(r"\{\{ref:([A-Za-z0-9_-]+)\|([^{}]*)\}\}")
GUIDES = CONTENT / "install.data.js"
GUIDE_OBJECT = re.compile(r"window\.DECK_GUIDES\s*=\s*(\{.*\})\s*;\s*$", re.S)
SWITCHES = CONTENT / "switch.data.js"
SWITCH_OBJECT = re.compile(r"window\.DECK_SWITCHES\s*=\s*(\{.*\})\s*;\s*$", re.S)
SCHOOLS = CONTENT / "schools.data.js"
SCHOOL_OBJECT = re.compile(r"window\.DECK_SCHOOLS\s*=\s*(\{.*\})\s*;\s*$", re.S)
SCHOOL_FIELDS = ("name", "fullName", "oneLine", "split", "suits", "why", "cost", "example", "source", "sourceLabel")
YEAR = re.compile(r"\b(?:19|20)\d{2}\b")
# A shell command that stayed in prose instead of a step's commands list. The
# installer words, not the bare verbs, so a sentence can still say "install".
COMMANDISH = re.compile(
    r"(?i)\b(?:curl|wget|npm|npx|pnpm|yarn|brew|winget|scoop|choco|pip|pipx|apt-get|apt|dnf|apk|cargo|irm|iex)\b"
    r"|--cask|\|\s*(?:bash|sh|zsh|iex)\b"
)


class BuildError(Exception):
    pass


def one_line(text):
    return " ".join(text.split())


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


def load_manifest():
    if not MANIFEST.exists():
        raise BuildError(f"missing manifest: {MANIFEST}")
    try:
        data = json.loads(MANIFEST.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise BuildError(f"slides.json is not valid JSON: {exc}")
    tracks = data.get("tracks")
    if not isinstance(tracks, list) or not tracks:
        raise BuildError("slides.json: 'tracks' must be a non-empty list")
    order = []
    seen = set()
    track_ids = set()
    for track in tracks:
        tid = track.get("id")
        source = track.get("source")
        groups = track.get("groups")
        if not tid or not source or not isinstance(groups, list):
            raise BuildError("slides.json: each track needs id, source and groups")
        if tid in track_ids:
            raise BuildError(f"slides.json: duplicate track id '{tid}'")
        track_ids.add(tid)
        if not (CONTENT / source).exists():
            raise BuildError(f"slides.json: source file '{source}' for track '{tid}' not found")
        for group in groups:
            for key in group.get("slides", []):
                if key in seen:
                    raise BuildError(f"slides.json: slide key '{key}' repeats")
                seen.add(key)
                order.append((key, tid, source))
    if not order:
        raise BuildError("slides.json: no slides declared")
    return tracks, order


ONES = (
    "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
    "seventeen", "eighteen", "nineteen",
)
TENS = ("", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety")
DERIVED = ("slides", "script-lines", "loop-lines", "safeguard-layers")


def number_to_words(n):
    if isinstance(n, bool) or not isinstance(n, int) or n < 0 or n > 999:
        raise BuildError(f"count {n!r} is outside the spelling range 0..999")
    if n < 20:
        return ONES[n]
    if n < 100:
        tens, ones = divmod(n, 10)
        return TENS[tens] + ("-" + ONES[ones] if ones else "")
    hundreds, rest = divmod(n, 100)
    words = ONES[hundreds] + " hundred"
    if rest:
        words += " " + number_to_words(rest)
    return words


def load_counts():
    if not COUNTS.exists():
        raise BuildError(f"missing counts file: {COUNTS}")
    try:
        data = json.loads(COUNTS.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise BuildError(f"counts.json is not valid JSON: {exc}")
    if not isinstance(data, dict) or not data:
        raise BuildError("counts.json must be a non-empty object of name: number")
    counts = {}
    for name, value in data.items():
        if not re.fullmatch(r"[A-Za-z0-9_-]+", name):
            raise BuildError(f"counts.json: bad count name '{name}'")
        if isinstance(value, bool) or not isinstance(value, int) or value < 0:
            raise BuildError(f"counts.json: count '{name}' must be a non-negative integer")
        if name in DERIVED or name.startswith("track:"):
            raise BuildError(f"counts.json: count name '{name}' is reserved for a derived count")
        counts[name] = value
    return counts


def load_guides():
    """Load the install-guide registry and keep shell commands out of prose.

    The registry stays strict JSON inside its assignment so this can read it. A
    command belongs in a step's commands list, where the renderer prints it as
    a code line; one that leaks into the step text or a caption fails the build.
    """
    if not GUIDES.exists():
        return None
    source = GUIDES.read_text(encoding="utf-8")
    match = GUIDE_OBJECT.search(source)
    if not match:
        raise BuildError("install.data.js: expected window.DECK_GUIDES = { ... };")
    try:
        data = json.loads(match.group(1))
    except json.JSONDecodeError as exc:
        raise BuildError(f"install.data.js is not valid JSON: {exc}")
    for gid, guide in data.items():
        steps = guide.get("steps")
        if not isinstance(steps, list) or not steps:
            raise BuildError(f"install.data.js: guide '{gid}' has no steps")
        for field in ("platform", "lookFor", "caveat"):
            leaked = COMMANDISH.search(guide.get(field, ""))
            if leaked:
                raise BuildError(
                    f"install.data.js: guide '{gid}': '{leaked.group(0)}' is a shell command in {field}; move it to a step's commands"
                )
        for field in ("website", "stepsPage"):
            if not str(guide.get(field, "")).startswith("https://"):
                raise BuildError(f"install.data.js: guide '{gid}' needs a {field} https link")
        for index, step in enumerate(steps, 1):
            where = f"install.data.js: guide '{gid}' step {index}"
            for field in ("label", "text"):
                if not isinstance(step.get(field), str) or not step[field].strip():
                    raise BuildError(f"{where}: missing {field}")
                leaked = COMMANDISH.search(step[field])
                if leaked:
                    raise BuildError(
                        f"{where}: '{leaked.group(0)}' is a shell command in {field}; move it to commands"
                    )
            for item in step.get("commands", []):
                if not (
                    isinstance(item, list)
                    and len(item) == 2
                    and all(isinstance(value, str) for value in item)
                    and item[1].strip()
                ):
                    raise BuildError(f"{where}: each command must be [when, command] with a non-empty command")
    return data


def load_switches():
    """Load the per-harness switch table and keep commands out of its prose.

    Same contract as the install guides: a shell command belongs in a commands
    list keyed by the side that runs it, and every switch names the page its
    text came from.
    """
    if not SWITCHES.exists():
        return None
    source = SWITCHES.read_text(encoding="utf-8")
    match = SWITCH_OBJECT.search(source)
    if not match:
        raise BuildError("switch.data.js: expected window.DECK_SWITCHES = { ... };")
    try:
        data = json.loads(match.group(1))
    except json.JSONDecodeError as exc:
        raise BuildError(f"switch.data.js is not valid JSON: {exc}")
    for hid, harness in data.items():
        switches = harness.get("switches")
        if not isinstance(switches, list) or not switches:
            raise BuildError(f"switch.data.js: harness '{hid}' has no switches")
        for index, item in enumerate(switches, 1):
            where = f"switch.data.js: harness '{hid}' switch {index}"
            if not isinstance(item.get("name"), str) or not item["name"].strip():
                raise BuildError(f"{where}: missing name")
            if not any(isinstance(item.get(side), str) and item[side].strip() for side in ("ui", "cli")):
                raise BuildError(f"{where}: needs ui, cli or both")
            for field in ("name", "question", "ui", "cli"):
                leaked = COMMANDISH.search(item.get(field) or "")
                if leaked:
                    raise BuildError(
                        f"{where}: '{leaked.group(0)}' is a shell command in {field}; move it to commands"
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
    return data


def load_schools():
    """Load the delegation-schools registry and hold every entry to one contract.

    Every school carries the same fields in the same order, a dated example and
    an https source, so the fairness rule is mechanical. At most one school may
    carry recommended: true.
    """
    if not SCHOOLS.exists():
        return None
    source = SCHOOLS.read_text(encoding="utf-8")
    match = SCHOOL_OBJECT.search(source)
    if not match:
        raise BuildError("schools.data.js: expected window.DECK_SCHOOLS = { ... };")
    try:
        data = json.loads(match.group(1))
    except json.JSONDecodeError as exc:
        raise BuildError(f"schools.data.js is not valid JSON: {exc}")
    if not isinstance(data, dict) or not data:
        raise BuildError("schools.data.js: the registry must be a non-empty object")
    recommended = []
    for sid, school in data.items():
        if not isinstance(school, dict):
            raise BuildError(f"schools.data.js: school '{sid}' must be an object")
        unknown = [key for key in school if key not in set(SCHOOL_FIELDS) | {"recommended"}]
        if unknown:
            raise BuildError(f"schools.data.js: school '{sid}' has unknown field(s): {', '.join(unknown)}")
        expected = list(SCHOOL_FIELDS)
        if "recommended" in school:
            expected.insert(1, "recommended")
        if list(school.keys()) != expected:
            raise BuildError(f"schools.data.js: school '{sid}' fields must be in the order {', '.join(expected)}")
        for field in SCHOOL_FIELDS:
            value = school.get(field)
            if not isinstance(value, str) or not value.strip():
                raise BuildError(f"schools.data.js: school '{sid}' is missing {field}")
            if "{{" in value or "}}" in value:
                raise BuildError(f"schools.data.js: school '{sid}' field '{field}' must not carry a token")
        if not school["source"].startswith("https://"):
            raise BuildError(f"schools.data.js: school '{sid}' field 'source' must be an https URL")
        if not YEAR.search(school["example"]):
            raise BuildError(
                f"schools.data.js: school '{sid}' field 'example' needs a date with a year (for example 'as of December 2026')"
            )
        if "recommended" in school:
            if school["recommended"] is not True:
                raise BuildError(f"schools.data.js: school '{sid}' field 'recommended' must be true when present")
            recommended.append(sid)
    if len(recommended) > 1:
        raise BuildError(
            "schools.data.js: 'recommended' may mark at most one school; found " + ", ".join(recommended)
        )
    return data


def load_labels(articles, indexes, counts):
    """Read the per-slide names from the article element itself.

    data-rail is the short label in the rail and the mobile list, data-note the
    one-line note under it, data-map the label in the whole-map index (defaults
    to data-rail). Names live on the slide's own article so the manifest stays
    order only and the nav and the index are derived from it.
    """
    labels = {}
    for key, article in articles.items():
        head = article.split(">", 1)[0]
        values = {}
        for name in ("rail", "note", "map"):
            match = re.search(r'\bdata-' + name + r'="([^"]*)"', head)
            values[name] = match.group(1) if match else ""
        where = f"slide '{key}'"
        if not values["rail"].strip():
            raise BuildError(f"{where}: needs data-rail on its <article>")
        if not values["note"].strip():
            raise BuildError(f"{where}: needs data-note on its <article>")
        labels[key] = {
            "rail": resolve_text(values["rail"], indexes, counts, where),
            "note": resolve_text(values["note"], indexes, counts, where),
            "map": resolve_text(values["map"] or values["rail"], indexes, counts, where),
        }
    seen = {}
    for key, value in labels.items():
        slug = value["rail"].strip().lower()
        if slug in seen:
            raise BuildError(f"slides '{seen[slug]}' and '{key}' share the rail label '{value['rail']}'")
        seen[slug] = key
    return labels


def track_note(track, indexes, counts, field="note"):
    note = track.get(field) or track.get("note")
    if not isinstance(note, str) or not note.strip():
        raise BuildError(f"slides.json: track '{track.get('id')}' needs a note")
    return resolve_text(note, indexes, counts, f"slides.json track '{track['id']}'")


def render_index(tracks, labels, indexes, counts):
    """The whole-map list, generated from the manifest and the article labels."""
    out = []
    for track in tracks:
        out.append(f"  <h2>{escape_html(track['label'], quote=False)}</h2>")
        out.append(f'  <p class="muted small">{track_note(track, indexes, counts, "indexNote")}</p>')
        for group in track["groups"]:
            out.append(f'    <p class="kicker"><span class="kicker-group">{escape_html(group["name"], quote=False)}</span></p>')
            out.append('    <div class="concept-links">')
            for key in group["slides"]:
                out.append(
                    f'      <button class="concept-link button" type="button" data-go="{indexes[key]}">'
                    f'{escape_html(labels[key]["map"], quote=False)}</button>'
                )
            out.append("    </div>")
    return "\n".join(out)


def nav_js(tracks, labels, indexes, counts):
    """window.DECK_NAV, the rail and mobile nav, generated from the manifest."""
    out = []
    for track in tracks:
        groups = []
        for group in track["groups"]:
            items = [[indexes[key], labels[key]["rail"], labels[key]["note"]] for key in group["slides"]]
            groups.append({"name": group["name"], "items": items})
        out.append({
            "track": track["id"],
            "label": track["label"],
            "note": track_note(track, indexes, counts),
            "groups": groups,
        })
    return "window.DECK_NAV = " + json.dumps(out, ensure_ascii=False, indent=2) + ";"


def count_markup(articles, key, pattern, label):
    if key not in articles:
        raise BuildError(f"derived count '{label}': slide key '{key}' not found")
    return len(re.findall(pattern, articles[key]))


def build_counts(base, tracks, order, articles):
    counts = dict(base)
    counts["slides"] = len(order)
    for track in tracks:
        counts[f"track:{track['id']}"] = sum(1 for _, tid, _ in order if tid == track["id"])
    counts["script-lines"] = count_markup(
        articles, "whole-program", r'<div class="code-line[\s"]', "script-lines"
    )
    counts["loop-lines"] = count_markup(
        articles, "loop", r'<div class="code-line is-focus"', "loop-lines"
    )
    counts["safeguard-layers"] = count_markup(
        articles, "safeguards", r'<div class="step-row[\s"]', "safeguard-layers"
    )
    return counts


def resolve_count(name, counts, where):
    if name in counts:
        return counts[name]
    if name.startswith("track:"):
        raise BuildError(f"{where}: unknown track id '{name.split(':', 1)[1]}' in count token")
    raise BuildError(f"{where}: unknown count name '{name}'")


def collect_articles(source, track_id):
    text = read(f"content/{source}")
    articles = {}
    seen = 0
    for match in ARTICLE.finditer(text):
        seen += 1
        attrs = match.group(1)
        km = re.search(r'\bdata-key="([^"]*)"', attrs)
        if not km or not km.group(1):
            raise BuildError(f"{source}: article {seen} has no data-key")
        key = km.group(1)
        if key in articles:
            raise BuildError(f"{source}: slide key '{key}' repeats")
        clean = re.sub(r'\s+data-(?:slide|track)="[^"]*"', "", attrs)
        body = "<article" + clean + ">" + match.group(2) + "</article>"
        articles[key] = body
    return articles


def resolve_text(text, indexes, counts, where):
    def repl(match):
        kind, key = match.group(1), match.group(2)
        if kind == "word":
            return number_to_words(resolve_count(key, counts, where))
        if kind == "Word":
            return number_to_words(resolve_count(key, counts, where)).capitalize()
        if kind == "num" and (key in counts or key.startswith("track:")):
            return str(resolve_count(key, counts, where))
        if key not in indexes:
            raise BuildError(f"{where}: unknown slide key '{key}'")
        n = indexes[key]
        if kind == "num":
            return str(n)
        if kind == "pad":
            return f"{n:02d}"
        if kind == "slide":
            return f"slide {n}"
        return f"Slide {n}"
    return TOKEN.sub(repl, text)


def resolve_html(text, indexes, counts, where, refs=None):
    def ref_repl(match):
        key, label = match.group(1), match.group(2)
        if key not in indexes:
            raise BuildError(f"{where}: unknown slide key '{key}' in ref token")
        n = indexes[key]
        if refs is not None:
            refs[key] = refs.get(key, 0) + 1
        return f'<a class="kw ref" data-go="{n}" href="#slide-{n}">{escape_html(label, quote=False)}</a>'
    text = REF.sub(ref_repl, text)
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


def main():
    tracks, order = load_manifest()
    base_counts = load_counts()
    indexes = {key: i for i, (key, _, _) in enumerate(order)}

    articles = {}
    for track in tracks:
        found = collect_articles(track["source"], track["id"])
        for key in found:
            if key in articles:
                raise BuildError(f"{track['source']}: slide key '{key}' repeats")
            if key not in indexes:
                raise BuildError(f"{track['source']}: article key '{key}' is not in slides.json")
        articles.update(found)

    counts = build_counts(base_counts, tracks, order, articles)
    load_guides()
    load_switches()
    load_schools()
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
        refs = {}
        slides_html.append(resolve_html(article, indexes, counts, source, refs))
        refs_by_slide[key] = refs

    empty_refs = [key for key, _, _ in order if not refs_by_slide.get(key)]
    if empty_refs:
        raise BuildError("article has no ref tokens: " + ", ".join(empty_refs))

    index_html = render_index(tracks, labels, indexes, counts)
    for i, html_piece in enumerate(slides_html):
        slides_html[i] = html_piece.replace("<!--@index-->", index_html)
    if any("<!--@index-->" in html_piece for html_piece in slides_html):
        raise BuildError("unresolved index marker left in output")

    refs_js = ["window.DECK_REFS = {"]
    for key, _, _ in order:
        items = ", ".join(f'["{k}", {v}]' for k, v in refs_by_slide[key].items())
        refs_js.append(f'  "{key}": [{items}],')
    refs_js.append("};")
    refs_block = (
        "<script>\n" + "\n".join(refs_js) + "\n"
        + nav_js(tracks, labels, indexes, counts) + "\n</script>"
    )

    html = read("index.html")
    if "<!--@slides-->" not in html:
        raise BuildError("index.html: <!--@slides--> marker not found")
    if "<!--@refs-->" not in html:
        raise BuildError("index.html: <!--@refs--> marker not found")
    html = html.replace("<!--@refs-->", refs_block)
    html = html.replace("<!--@slides-->", "\n".join(slides_html))
    html = resolve_html(html, indexes, counts, "index.html")
    html = INCLUDE.sub(lambda m: read(m.group(1)), html)
    html = LINK.sub(lambda m: "<style>\n" + read(m.group(1)) + "\n</style>", html)
    html = SCRIPT.sub(
        lambda m: "<script>\n" + resolve_js(read(m.group(1)), indexes, counts, m.group(1)) + "\n</script>",
        html,
    )
    html = IMAGE.sub(inline_image, html)
    html = FONT.sub(inline_font, html)

    leftover = TOKEN.findall(html)
    if leftover:
        raise BuildError(f"unresolved tokens in output: {leftover[:5]}")
    if "{{ref:" in html:
        raise BuildError("unresolved ref token in output")
    if "{{" in html and ("slide:" in html or "num:" in html or "word:" in html or "Word:" in html):
        raise BuildError("unresolved slide or count token in output")

    OUT.parent.mkdir(parents=True, exist_ok=True)
    with open(OUT, "w", encoding="utf-8", newline="") as fh:
        fh.write(html)
    print(f"{OUT.name}: {len(html):,} bytes, {len(order)} slides -> {OUT}")
    for key, _, _ in order:
        refs = refs_by_slide[key]
        print(f"refs: {key}: {len(refs)} distinct, {sum(refs.values())} mentions")


if __name__ == "__main__":
    try:
        main()
    except BuildError as exc:
        print(f"build failed: {exc}", file=sys.stderr)
        sys.exit(1)
