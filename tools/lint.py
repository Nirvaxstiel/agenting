#!/usr/bin/env python3
"""Source checks the build does not do.

The build (tools/build.py) resolves and inlines; it fails on broken structure:
unknown keys, duplicate keys, unresolved tokens, a ref-less slide, a shell
command in registry prose. This tool checks the rules that used to live only in
prose, and reports the ones that are taste rather than error.

Errors (exit 1):
  em-dash in src/                        no em-dashes anywhere in the source
  raw colour outside 01-tokens.css       colour goes through --t-* tokens
  literal slide number in prose          write {{slide:<key>}}, never "slide 12"
  article missing data-key/rail/note     a slide names itself on its <article>
  duplicate data-rail label              the rail and the map index would repeat
  unresolved {{ token or em-dash in dist

Warnings (reported, never fail):
  slide word count outside 250-350       the editorial budget (prose only)
  registry entry word count              informational, the renderer owns it

Run:  python tools/lint.py            summary and the worst offenders
      python tools/lint.py --words    every slide's word count
"""
from html.parser import HTMLParser
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
CONTENT = SRC / "content"
DIST = ROOT / "dist" / "agenting.html"
MANIFEST = CONTENT / "slides.json"
TOKENS_CSS = "01-tokens.css"

WORD_MIN, WORD_MAX = 250, 350
ARTICLE = re.compile(r"<article\b([^>]*)>(.*?)</article>", re.S)
HEX_COLOUR = re.compile(r"(?<!&)#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(")
LITERAL_SLIDE = re.compile(r"\b[Ss]lides?\s+\d{1,2}\b")
REGISTRY = re.compile(r"window\.DECK_[A-Z]+\s*=\s*(\{.*\})\s*;\s*$", re.S)


SKIP_CLASSES = {"codebox", "runbox", "code-text", "code-note", "loop-steps"}
VOID_TAGS = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}


class ProseExtractor(HTMLParser):
    """Visible prose of an article: text outside the code and output blocks.

    Code strips (code-text and code-note spans, pre blocks, codebox and runbox
    blocks, the loop ladder) are lines of code or output, not prose, so they are
    left out of the 250-350 word budget. A {{...}} token counts as one word.
    """

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.skip = 0
        self.parts = []

    def handle_starttag(self, tag, attrs):
        if self.skip:
            if tag not in VOID_TAGS:
                self.skip += 1
            return
        classes = set(dict(attrs).get("class", "").split())
        if tag in ("pre", "script", "style") or classes & SKIP_CLASSES:
            self.skip = 1

    def handle_startendtag(self, tag, attrs):
        pass

    def handle_endtag(self, tag):
        if self.skip and tag not in VOID_TAGS:
            self.skip -= 1

    def handle_data(self, data):
        if not self.skip:
            self.parts.append(data)


def strip_prose(body):
    parser = ProseExtractor()
    parser.feed(body)
    parser.close()
    text = re.sub(r"\{\{[^{}]*\}\}", " X ", " ".join(parser.parts))
    return re.findall(r"[A-Za-z0-9][A-Za-z0-9'\u2019\-]*", text)


def article_files():
    return sorted(CONTENT.glob("*.html"))


def articles():
    found = []
    for path in article_files():
        text = path.read_text(encoding="utf-8")
        for match in ARTICLE.finditer(text):
            attrs, body = match.group(1), match.group(2)
            key = re.search(r'\bdata-key="([^"]*)"', attrs)
            found.append({
                "file": path.name,
                "attrs": attrs,
                "body": body,
                "key": key.group(1) if key else "",
                "line": text[:match.start()].count("\n") + 1,
            })
    return found


def attr(attrs, name):
    match = re.search(r'\b' + name + r'="([^"]*)"', attrs)
    return match.group(1) if match else ""


def main(argv):
    show_words = "--words" in argv
    errors, warnings = [], []

    # 1. em-dash in src/
    for path in sorted(SRC.rglob("*")):
        if not path.is_file() or path.suffix not in (".html", ".css", ".js", ".json", ".md"):
            continue
        for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if "\u2014" in line:
                errors.append(f"em-dash: {path.relative_to(SRC)}:{number}")

    # 2. raw colour outside the token file
    for path in sorted(SRC.rglob("*")):
        if not path.is_file() or path.suffix not in (".html", ".css", ".js"):
            continue
        if path.name == TOKENS_CSS:
            continue
        for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if line.strip().startswith("/*") or "/*" in line:
                continue
            if HEX_COLOUR.search(line):
                errors.append(f"raw colour outside tokens: {path.relative_to(SRC)}:{number}")

    # 3. articles: identity, labels, literal slide numbers, word budget
    found = articles()
    seen = {}
    counts = []
    for item in found:
        where = f"{item['file']}:{item['line']} slide '{item['key'] or '?'}'"
        if not item["key"]:
            errors.append(f"{where}: no data-key")
            continue
        for name in ("data-rail", "data-note"):
            if not attr(item["attrs"], name).strip():
                errors.append(f"{where}: missing {name}")
        rail = attr(item["attrs"], "data-rail").strip().lower()
        if rail:
            if rail in seen:
                errors.append(f"{where}: rail label '{rail}' also used by '{seen[rail]}'")
            seen[rail] = item["key"]
        for match in LITERAL_SLIDE.finditer(re.sub(r"<[^>]+>", " ", item["body"])):
            errors.append(f"{where}: literal slide number '{match.group(0)}'")
        counts.append((item["key"], len(strip_prose(item["body"]))))

    # manifest coverage: every key once, every article in the manifest
    try:
        manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
        order = [k for t in manifest["tracks"] for g in t["groups"] for k in g["slides"]]
    except (OSError, json.JSONDecodeError, KeyError, TypeError) as exc:
        errors.append(f"slides.json: {exc}")
        order = []
    if order:
        keys = [item["key"] for item in found if item["key"]]
        missing = [k for k in order if k not in keys]
        extra = [k for k in keys if k not in order]
        if missing:
            errors.append("slides.json keys with no article: " + ", ".join(missing))
        if extra:
            errors.append("articles not in slides.json: " + ", ".join(extra))

    # 4. the built file
    if DIST.exists():
        dist = DIST.read_text(encoding="utf-8")
        if "\u2014" in dist:
            errors.append(f"em-dash in {DIST.relative_to(ROOT)}: {dist.count(chr(0x2014))}")
        leftover = re.findall(r"\{\{[^{}]*\}\}", dist)
        if leftover:
            errors.append(f"unresolved token in {DIST.relative_to(ROOT)}: {leftover[:3]}")
    else:
        warnings.append("dist/agenting.html not built; run tools/build.py first")

    # 5. warnings: word budget, registries
    over = sorted([(k, n) for k, n in counts if n > WORD_MAX], key=lambda x: -x[1])
    under = sorted([(k, n) for k, n in counts if n < WORD_MIN], key=lambda x: x[1])
    if over:
        warnings.append(f"{len(over)} slides over {WORD_MAX} words (worst: " + ", ".join(f"{k} {n}" for k, n in over[:5]) + ")")
    if under:
        warnings.append(f"{len(under)} slides under {WORD_MIN} words (" + ", ".join(f"{k} {n}" for k, n in under[:5]) + ")")

    for path in sorted(CONTENT.glob("*.data.js")):
        match = REGISTRY.search(path.read_text(encoding="utf-8"))
        if not match:
            continue
        try:
            data = json.loads(match.group(1))
        except json.JSONDecodeError as exc:
            errors.append(f"{path.name}: not strict JSON: {exc}")
            continue
        words = []
        for name, entry in data.items():
            text = json.dumps(entry, ensure_ascii=False)
            text = re.sub(r"https?://\S+", " ", text)
            words.append((name, len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'\u2019\-]*", text))))
        if words:
            warnings.append(f"{path.name}: " + ", ".join(f"{n} {w}w" for n, w in words))

    # 6. report
    for message in errors:
        print(f"error  {message}")
    for message in warnings:
        print(f"warn   {message}")
    if show_words:
        for key, number in sorted(counts, key=lambda x: -x[1]):
            flag = " over" if number > WORD_MAX else (" under" if number < WORD_MIN else "")
            print(f"words  {number:4d}  {key}{flag}")
    print(f"lint: {len(found)} articles, {len(errors)} errors, {len(warnings)} warnings")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
