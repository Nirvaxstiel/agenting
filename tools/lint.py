#!/usr/bin/env python3
"""Source checks the build does not run: em-dashes, raw colours, article labels,
literal slide numbers, word budget, registries, and the built file. Prints
error and warn lines and exits 1 when at least one error is found."""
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


SKIP_CLASSES = {"runbox", "code-text", "code-note"}
VOID_TAGS = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}


class ProseExtractor(HTMLParser):
    """Visible prose of an article: text outside code strips and pre blocks.
    A {{...}} token counts as one word."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.skip_depth = 0
        self.text_parts = []

    def handle_starttag(self, tag, attrs):
        if self.skip_depth:
            if tag not in VOID_TAGS:
                self.skip_depth += 1
            return
        classes = set(dict(attrs).get("class", "").split())
        if tag in ("pre", "script", "style") or classes & SKIP_CLASSES:
            self.skip_depth = 1

    def handle_startendtag(self, tag, attrs):
        pass

    def handle_endtag(self, tag):
        if self.skip_depth and tag not in VOID_TAGS:
            self.skip_depth -= 1

    def handle_data(self, data):
        if not self.skip_depth:
            self.text_parts.append(data)


def strip_prose(body):
    parser = ProseExtractor()
    parser.feed(body)
    parser.close()
    text = re.sub(r"\{\{[^{}]*\}\}", " X ", " ".join(parser.text_parts))
    return re.findall(r"[A-Za-z0-9][A-Za-z0-9'\u2019\-]*", text)


def article_files():
    return sorted(CONTENT.glob("*.html"))


def articles():
    found = []
    for path in article_files():
        text = path.read_text(encoding="utf-8")
        for match in ARTICLE.finditer(text):
            attrs, body = match.group(1), match.group(2)
            key_match = re.search(r'\bdata-key="([^"]*)"', attrs)
            found.append({
                "file": path.name,
                "attrs": attrs,
                "body": body,
                "key": key_match.group(1) if key_match else "",
                "line": text[:match.start()].count("\n") + 1,
            })
    return found


def attr(attrs, name):
    match = re.search(r"\b" + name + r'="([^"]*)"', attrs)
    return match.group(1) if match else ""


def check_em_dashes():
    errors = []
    for path in sorted(SRC.rglob("*")):
        if not path.is_file() or path.suffix not in (".html", ".css", ".js", ".json", ".md"):
            continue
        for line_number, line_text in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if "\u2014" in line_text:
                errors.append(f"em-dash: {path.relative_to(SRC)}:{line_number}")
    return errors


def check_raw_colours():
    errors = []
    for path in sorted(SRC.rglob("*")):
        if not path.is_file() or path.suffix not in (".html", ".css", ".js"):
            continue
        if path.name == TOKENS_CSS:
            continue
        for line_number, line_text in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if line_text.strip().startswith("/*") or "/*" in line_text:
                continue
            if HEX_COLOUR.search(line_text):
                errors.append(f"raw colour outside tokens: {path.relative_to(SRC)}:{line_number}")
    return errors


def check_articles(found):
    errors = []
    seen_rails = {}
    counts = []
    for article in found:
        where = f"{article['file']}:{article['line']} slide '{article['key'] or '?'}'"
        if not article["key"]:
            errors.append(f"{where}: no data-key")
            continue
        for name in ("data-rail", "data-note"):
            if not attr(article["attrs"], name).strip():
                errors.append(f"{where}: missing {name}")
        rail = attr(article["attrs"], "data-rail").strip().lower()
        if rail:
            if rail in seen_rails:
                errors.append(f"{where}: rail label '{rail}' also used by '{seen_rails[rail]}'")
            seen_rails[rail] = article["key"]
        for match in LITERAL_SLIDE.finditer(re.sub(r"<[^>]+>", " ", article["body"])):
            errors.append(f"{where}: literal slide number '{match.group(0)}'")
        counts.append((article["key"], len(strip_prose(article["body"]))))
    return errors, counts


def check_heading_order(found):
    errors = []
    for article in found:
        where = f"{article['file']}:{article['line']} slide '{article['key'] or '?'}'"
        levels = [int(level) for level in re.findall(r"<h([1-4])[\s>]", article["body"])]
        if not levels:
            continue
        if levels[0] != 2:
            errors.append(f"{where}: first heading is h{levels[0]}, expected h2")
        previous = 1
        for level in levels:
            if level > previous + 1:
                errors.append(f"{where}: heading skips from h{previous} to h{level}")
                break
            previous = level
    return errors


def check_manifest_coverage(found):
    errors = []
    try:
        manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
        order = [key for track in manifest["tracks"] for group in track["groups"] for key in group["slides"]]
    except (OSError, json.JSONDecodeError, KeyError, TypeError) as exc:
        errors.append(f"slides.json: {exc}")
        order = []
    if order:
        keys = [article["key"] for article in found if article["key"]]
        missing = [key for key in order if key not in keys]
        extra = [key for key in keys if key not in order]
        if missing:
            errors.append("slides.json keys with no article: " + ", ".join(missing))
        if extra:
            errors.append("articles not in slides.json: " + ", ".join(extra))
    return errors


def check_built_file():
    errors, warnings = [], []
    if DIST.exists():
        dist_text = DIST.read_text(encoding="utf-8")
        if "\u2014" in dist_text:
            errors.append(f"em-dash in {DIST.relative_to(ROOT)}: {dist_text.count(chr(0x2014))}")
        leftover = re.findall(r"\{\{[^{}]*\}\}", dist_text)
        if leftover:
            errors.append(f"unresolved token in {DIST.relative_to(ROOT)}: {leftover[:3]}")
    else:
        warnings.append("dist/agenting.html not built; run tools/build.py first")
    return errors, warnings


def check_word_budget(counts):
    warnings = []
    over = sorted([(key, count) for key, count in counts if count > WORD_MAX], key=lambda pair: -pair[1])
    under = sorted([(key, count) for key, count in counts if count < WORD_MIN], key=lambda pair: pair[1])
    if over:
        warnings.append(f"{len(over)} slides over {WORD_MAX} words (worst: " + ", ".join(f"{key} {count}" for key, count in over[:5]) + ")")
    if under:
        warnings.append(f"{len(under)} slides under {WORD_MIN} words (" + ", ".join(f"{key} {count}" for key, count in under[:5]) + ")")
    return warnings


def check_registries():
    errors, warnings = [], []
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
            warnings.append(f"{path.name}: " + ", ".join(f"{entry_name} {word_count}w" for entry_name, word_count in words))
    return errors, warnings


def main(argv):
    show_words = "--words" in argv
    found = articles()
    article_errors, counts = check_articles(found)
    built_errors, built_warnings = check_built_file()
    registry_errors, registry_warnings = check_registries()
    errors = (
        check_em_dashes()
        + check_raw_colours()
        + article_errors
        + check_heading_order(found)
        + check_manifest_coverage(found)
        + built_errors
        + registry_errors
    )
    warnings = built_warnings + check_word_budget(counts) + registry_warnings

    for message in errors:
        print(f"error  {message}")
    for message in warnings:
        print(f"warn   {message}")
    if show_words:
        for key, number in sorted(counts, key=lambda pair: -pair[1]):
            flag = " over" if number > WORD_MAX else (" under" if number < WORD_MIN else "")
            print(f"words  {number:4d}  {key}{flag}")
    print(f"lint: {len(found)} articles, {len(errors)} errors, {len(warnings)} warnings")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
