#!/usr/bin/env python3
"""Source checks the build does not run: em-dashes, raw colours, article labels,
literal slide numbers, word budget, registries, accessible names and ARIA shape
(warnings), and the built file. Prints error and warn lines and exits 1 when at
least one error is found."""
from html.parser import HTMLParser
from pathlib import Path
import calendar
import datetime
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


SKIP_CLASSES = {"runbox", "code-text", "code-note", "window-head"}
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


BLOCK_COMMENT = re.compile(r"/\*.*?\*/", re.S)


def strip_block_comments(text):
    """Blank /* ... */ comments, keeping their newlines so line numbers hold."""
    return BLOCK_COMMENT.sub(lambda match: "\n" * match.group(0).count("\n"), text)


def check_raw_colours():
    errors = []
    for path in sorted(SRC.rglob("*")):
        if not path.is_file() or path.suffix not in (".html", ".css", ".js"):
            continue
        if path.name == TOKENS_CSS:
            continue
        source = strip_block_comments(path.read_text(encoding="utf-8"))
        for line_number, line_text in enumerate(source.splitlines(), 1):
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


LANDMARK_TAGS = {"header", "footer", "nav", "main", "aside", "section", "form", "search"}
INTERACTIVE_TAGS = {"a", "area", "button", "img", "input", "select", "summary", "textarea"}


class ElementCollector(HTMLParser):
    """Every start tag with its attributes, the text inside it (an aria-hidden
    subtree does not count) and whether it sits inside a role="tablist"."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.elements = []
        self.open = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        parent = self.open[-1] if self.open else None
        record = {
            "tag": tag,
            "attrs": attributes,
            "line": self.getpos()[0],
            "text": [],
            "in_tablist": (parent["in_tablist"] if parent else False) or attributes.get("role") == "tablist",
            "hidden": (parent["hidden"] if parent else False) or attributes.get("aria-hidden") == "true",
        }
        self.elements.append(record)
        if tag not in VOID_TAGS:
            self.open.append(record)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if self.open and self.open[-1]["tag"] == tag:
            self.open.pop()

    def handle_endtag(self, tag):
        for index in range(len(self.open) - 1, -1, -1):
            if self.open[index]["tag"] == tag:
                del self.open[index:]
                break

    def handle_data(self, data):
        for record in self.open:
            if record["tag"] == "button" and not record["hidden"]:
                record["text"].append(data)


def check_accessibility():
    """Warning-only static ARIA shape checks for the shell and the articles."""
    warnings = []
    targets = [SRC / "index.html"] + sorted(CONTENT.glob("*.html"))
    for path in targets:
        if not path.exists():
            continue
        collector = ElementCollector()
        collector.feed(path.read_text(encoding="utf-8"))
        collector.close()
        for element in collector.elements:
            tag, attrs = element["tag"], element["attrs"]
            where = f"{path.relative_to(SRC)}:{element['line']}"
            if tag == "button":
                name = attrs.get("aria-label") or attrs.get("title") or "".join(element["text"])
                if not name.strip():
                    warnings.append(f"a11y: {where}: <button> has no text, aria-label or title")
            if attrs.get("role") == "tab" and element["in_tablist"]:
                for name in ("aria-controls", "aria-selected"):
                    if name not in attrs:
                        warnings.append(f"a11y: {where}: role=\"tab\" needs {name}")
            if "aria-label" in attrs and not attrs.get("role", "").strip():
                if tag not in LANDMARK_TAGS and tag not in INTERACTIVE_TAGS:
                    warnings.append(f"a11y: {where}: aria-label on <{tag}> with no role")
    return warnings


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


def check_palette_terms(found):
    """Every concept the empty search state suggests must exist in the prose."""
    errors = []
    path = SRC / "js" / "03-palette.js"
    if not path.exists():
        return errors
    match = re.search(r"Try one concept:\s*([^`\n]+)", path.read_text(encoding="utf-8"))
    if not match:
        return errors
    terms = [term.strip().rstrip(".") for term in match.group(1).split(",") if term.strip()]
    corpus = " ".join(re.sub(r"<[^>]+>", " ", article["body"]) for article in found).lower()
    for term in terms:
        if not re.search(r"\b" + re.escape(term.lower()) + r"\b", corpus):
            errors.append(
                f"palette example term '{term}' does not occur in any article body (src/js/03-palette.js)"
            )
    return errors


MONTHS = {
    name[:3]: number for number, name in enumerate(
        ("january", "february", "march", "april", "may", "june", "july",
         "august", "september", "october", "november", "december"), 1
    )
}
DATE_PHRASE = re.compile(r"^as of ([A-Za-z]+)\.? (\d{4})$", re.I)


def parse_date_phrase(text):
    match = DATE_PHRASE.match(str(text).strip())
    if not match:
        return None
    month = MONTHS.get(match.group(1)[:3].lower())
    if not month:
        return None
    year = int(match.group(2))
    return datetime.date(year, month, calendar.monthrange(year, month)[1])


def check_freshness(max_age_days):
    """Warning-only freshness checks: stale dates, id drift, recommended flags."""
    warnings = []
    today = datetime.date.today()

    def registry(name):
        path = CONTENT / name
        if not path.exists():
            return None
        match = REGISTRY.search(path.read_text(encoding="utf-8"))
        if not match:
            return None
        try:
            return json.loads(match.group(1))
        except json.JSONDecodeError:
            return None

    def aged(label, text):
        parsed = parse_date_phrase(text)
        if not parsed:
            warnings.append(f"freshness: {label} has no 'as of Mon YYYY' date (found {text!r})")
            return
        age = (today - parsed).days
        if age > max_age_days:
            warnings.append(
                f"freshness: {label} date '{text}' is {age} days old (window {max_age_days}); re-verify the entry"
            )

    guides = registry("install.data.js")
    switches = registry("switch.data.js")
    schools = registry("schools.data.js")
    for guide_id, guide in (guides or {}).items():
        aged(f"install.data.js guide '{guide_id}'", guide.get("date", ""))
    for harness_id, harness in (switches or {}).items():
        aged(f"switch.data.js harness '{harness_id}'", harness.get("date", ""))
        for index, item in enumerate((harness.get("startHere") or {}).get("items", []), 1):
            aged(f"switch.data.js harness '{harness_id}' startHere {index}", item.get("date", ""))
    for school_id, school in (schools or {}).items():
        match = re.search(r"(?i)\bas of ([A-Za-z]+ \d{4})", school.get("example", ""))
        if match:
            aged(f"schools.data.js school '{school_id}' example", "as of " + match.group(1))
        else:
            warnings.append(
                f"freshness: schools.data.js school '{school_id}' example has no 'as of Month YYYY' date"
            )
    for name, data in (("install.data.js", guides), ("switch.data.js", switches), ("schools.data.js", schools)):
        if not data:
            continue
        recommended = [key for key, value in data.items() if isinstance(value, dict) and value.get("recommended") is True]
        if len(recommended) > 1:
            warnings.append(
                f"freshness: {name} marks {len(recommended)} entries as recommended ("
                + ", ".join(recommended)
                + "); at most one is expected"
            )
    return warnings


def check_readme_counts():
    """README describes concepts; slide ranges and file counts belong to the build."""
    errors = []
    path = ROOT / "README.md"
    if not path.exists():
        return errors
    text = path.read_text(encoding="utf-8")
    pattern = re.compile(
        r"(?i)\bslides?\s+\d+\b"
        r"|\b\d+\s+(?:files|slides)\b"
        r"|\b(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)\s+(?:files|slides)\b"
    )
    for match in pattern.finditer(text):
        line = text[:match.start()].count("\n") + 1
        errors.append(f"README.md:{line}: count literal '{match.group(0)}'; describe concepts instead of counts")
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
    fresh = "--fresh" in argv
    max_age_days = 180
    for index, arg in enumerate(argv):
        if arg == "--max-age-days" and index + 1 < len(argv):
            try:
                max_age_days = int(argv[index + 1])
            except ValueError:
                print(f"error  --max-age-days needs a whole number of days, got '{argv[index + 1]}'")
                return 2
        elif arg.startswith("--max-age-days="):
            try:
                max_age_days = int(arg.split("=", 1)[1])
            except ValueError:
                print(f"error  --max-age-days needs a whole number of days, got '{arg.split('=', 1)[1]}'")
                return 2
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
        + check_palette_terms(found)
        + check_readme_counts()
        + built_errors
        + registry_errors
    )
    warnings = built_warnings + check_word_budget(counts) + registry_warnings + check_accessibility()
    if fresh:
        warnings = warnings + check_freshness(max_age_days)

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
