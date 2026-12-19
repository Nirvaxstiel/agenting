#!/usr/bin/env python3
"""Dead-path gate: every class, id, custom property, selector target, export and
tool helper must have a live consumer. Prints one line per finding and exits 1."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
STYLES = SRC / "styles"
CONTENT = SRC / "content"
SCRIPTS = SRC / "js"
TOOLS = ROOT / "tools"

COMMENT = re.compile(r"/\*.*?\*/", re.S)
BLOCK = re.compile(r"([^{}]+)\{")
CLASS_SELECTOR = re.compile(r"\.(-?[A-Za-z_][\w-]*)")
CLASS_ATTR = re.compile(r"""class\s*=\s*(["'])(.*?)\1""", re.S)
ID_ATTR = re.compile(r'\bid="([^"]+)"')
ATTR_NAME = re.compile(r"\s([a-zA-Z][\w-]*)\s*=")
PROP_DEF = re.compile(r"(--[A-Za-z][\w-]*)\s*:")
PROP_READ = re.compile(r"var\(\s*(--[A-Za-z][\w-]*)")

JS_SELECTOR = re.compile(r"""(?:querySelector(?:All)?|closest|matches)\(\s*(['"`])(.+?)\1""")
JS_CLASS_SOURCES = (
    (re.compile(r"""className\s*=\s*(["'`])(.*?)\1""", re.S), 2),
    (re.compile(r"""classList\.(?:add|remove|toggle|contains)\(\s*(["'`])(.*?)\1"""), 2),
    (re.compile(r"""\bel\(\s*(["'`])[^"'`]*\1\s*,\s*(["'`])(.*?)\2"""), 3),
    (re.compile(r"""\bcreateElement\(\s*(["'`])[^"'`]*\1\s*,\s*(["'`])(.*?)\2"""), 3),
    (re.compile(r"""class:\s*(["'`])(.*?)\1"""), 2),
    (re.compile(r"""setAttribute\(\s*["']class["']\s*,\s*(["'`])(.*?)\1"""), 2),
    (re.compile(r"""class\s*=\s*\\?(["'])(.*?)\\?\1"""), 2),
)
JS_ATTR_SOURCES = (
    (re.compile(r"""setAttribute\(\s*(["'`])([a-z-]+)\1"""), 2),
)
JS_DATASET_ASSIGN = re.compile(r"""dataset\.([A-Za-z0-9]+)\s*=""")
JS_GLOBAL_ASSIGN = re.compile(r"window\.([A-Za-z_$][\w$]*)\s*=")
JS_GLOBAL_READ = re.compile(r"window\.([A-Za-z_$][\w$]*)\b")
DECK_OBJECT = re.compile(r"window\.Deck\s*=\s*\{(.*?)\n  \};", re.S)
PY_FUNCTION = re.compile(r"^def ([a-z_][\w]*)\(", re.M)
QUOTED = re.compile(r"""(['"])(.*?)\1""")
CLASS_TOKEN = re.compile(r"^-?[A-Za-z_][\w-]*$")
BOOLEAN_ATTR = re.compile(r"\s(data-[a-z0-9-]+|aria-[a-z-]+)")


def strip_comments(css):
    return COMMENT.sub("", css)


def css_selectors(css):
    found = []
    for match in BLOCK.finditer(strip_comments(css)):
        prelude = match.group(1).strip()
        if prelude.startswith("@"):
            continue
        found.append(prelude)
    return found


def selector_classes(selector):
    return set(CLASS_SELECTOR.findall(selector))


def css_classes(css):
    classes = set()
    for selector in css_selectors(css):
        classes.update(selector_classes(selector))
    return classes


def css_props(css):
    return set(PROP_DEF.findall(strip_comments(css)))


def class_attr_tokens(html):
    tokens = set()
    for _, value in CLASS_ATTR.findall(html):
        tokens.update(value.split())
    return tokens


def id_attr_tokens(html):
    return set(ID_ATTR.findall(html))


def attr_names(html):
    return set(ATTR_NAME.findall(html)) | set(BOOLEAN_ATTR.findall(html))


def js_class_tokens(js):
    tokens = set()
    for pattern, group in JS_CLASS_SOURCES:
        for match in pattern.finditer(js):
            tokens.update(match.group(group).split())
    for _, literal in QUOTED.findall(js):
        tokens.update(token for token in literal.split() if CLASS_TOKEN.match(token))
    return tokens


def kebab(camel):
    return "data-" + re.sub(r"([A-Z])", lambda match: "-" + match.group(1).lower(), camel)


def js_attr_names(js):
    names = {match.group(2) for pattern, _ in JS_ATTR_SOURCES for match in pattern.finditer(js)}
    names.update(kebab(name) for name in JS_DATASET_ASSIGN.findall(js))
    return names


def js_selectors(js):
    return [match.group(2) for match in JS_SELECTOR.finditer(js) if "${" not in match.group(2)]


def selector_ids(selector):
    return set(re.findall(r"#([\w-]+)", selector))


def selector_attrs(selector):
    return set(re.findall(r"\[([a-z0-9-]+)", selector))


def py_functions(source):
    return set(PY_FUNCTION.findall(source))


def references(name, text):
    return len(re.findall(r"(?<![\w-])" + re.escape(name) + r"(?![\w-])", text))


def deck_members(deck_js):
    match = DECK_OBJECT.search(deck_js)
    if not match:
        return set()
    body = match.group(1)
    named = set(re.findall(r"(?:^|,)\s*([A-Za-z_$][\w$]*)\s*:", body))
    shorthand = set(re.findall(r"(?:^|,)\s*([A-Za-z_$][\w$]*)\s*(?=,)", body))
    return named | shorthand


def source_bundle():
    styles = {path.name: path.read_text(encoding="utf-8") for path in sorted(STYLES.glob("*.css"))}
    scripts = {path.name: path.read_text(encoding="utf-8") for path in sorted(SCRIPTS.glob("*.js"))}
    pages = {path.name: path.read_text(encoding="utf-8") for path in sorted(CONTENT.glob("*.html"))}
    pages["index.html"] = (SRC / "index.html").read_text(encoding="utf-8")
    tools = {path.name: path.read_text(encoding="utf-8") for path in sorted(TOOLS.glob("*.py")) if path.name != Path(__file__).name}
    return styles, scripts, pages, tools


def check_css_classes(styles, scripts, pages, tools):
    defined = css_classes("\n".join(styles.values()))
    live = set()
    for page in pages.values():
        live.update(class_attr_tokens(page))
    for script in scripts.values():
        live.update(js_class_tokens(script))
    tool_text = "\n".join(tools.values())
    findings = []
    for name in sorted(defined):
        if name in live or references(name, tool_text):
            continue
        findings.append(f"css class .{name} has no markup, script or build consumer")
    return findings


def check_markup_classes(styles, scripts, pages, tools):
    defined = css_classes("\n".join(styles.values()))
    script_text = "\n".join(scripts.values())
    tool_text = "\n".join(tools.values())
    findings = []
    for page_name, page in sorted(pages.items()):
        for name in sorted(class_attr_tokens(page)):
            if name in defined or references(name, script_text) or references(name, tool_text):
                continue
            findings.append(f"markup class {name} in {page_name} has no css rule or script hook")
    return findings


def check_css_props(styles, scripts, pages, tools):
    css = "\n".join(styles.values())
    consumed = set(PROP_READ.findall(css))
    for text in list(scripts.values()) + list(pages.values()) + list(tools.values()):
        consumed.update(re.findall(r"(--[A-Za-z][\w-]*)", text))
    findings = []
    for name in sorted(css_props(css)):
        if name not in consumed:
            findings.append(f"css property {name} is defined but never read")
    return findings


def check_ids(styles, scripts, pages, tools):
    css = "\n".join(styles.values())
    script_text = "\n".join(scripts.values())
    tool_text = "\n".join(tools.values())
    all_pages = "\n".join(pages.values())
    findings = []
    for page_name, page in sorted(pages.items()):
        for name in sorted(id_attr_tokens(page)):
            if references(name, all_pages) > 1:
                continue
            if references(name, script_text) or references(name, css) or references(name, tool_text):
                continue
            findings.append(f"id {name} in {page_name} is never referenced")
    return findings


def check_js_selectors(styles, scripts, pages, tools):
    live_classes = css_classes("\n".join(styles.values()))
    live_ids = set()
    live_attrs = set()
    for page in pages.values():
        live_classes.update(class_attr_tokens(page))
        live_ids.update(id_attr_tokens(page))
        live_attrs.update(attr_names(page))
    for script in scripts.values():
        live_classes.update(js_class_tokens(script))
        live_attrs.update(js_attr_names(script))
    live_attrs.update(attr_names("\n".join(tools.values())))
    findings = []
    for script_name, script in sorted(scripts.items()):
        for selector in js_selectors(script):
            missing = sorted(
                ["." + name for name in selector_classes(selector) if name not in live_classes]
                + ["#" + name for name in selector_ids(selector) if name not in live_ids]
                + ["[" + name + "]" for name in selector_attrs(selector) if name not in live_attrs]
            )
            if missing:
                findings.append(f"selector {selector!r} in {script_name} targets nothing: {', '.join(missing)}")
    return findings


def check_global_exports(scripts):
    script_text = "\n".join(scripts.values())
    reads = JS_GLOBAL_READ.findall(script_text)
    assignments = JS_GLOBAL_ASSIGN.findall(script_text)
    findings = []
    for script_name, script in sorted(scripts.items()):
        for name in sorted(set(JS_GLOBAL_ASSIGN.findall(script))):
            if reads.count(name) - assignments.count(name) <= 0:
                findings.append(f"window.{name} in {script_name} is never read")
    return findings


def check_deck_members(scripts):
    script_text = "\n".join(scripts.values())
    findings = []
    for name in sorted(deck_members(scripts.get("01-deck.js", ""))):
        if not re.search(r"\bDeck\." + re.escape(name) + r"\b", script_text):
            findings.append(f"Deck.{name} is exported but never read")
    return findings


def check_tool_helpers(tools):
    findings = []
    for name, source in sorted(tools.items()):
        for function in sorted(py_functions(source)):
            if references(function, source) <= 1:
                findings.append(f"tools/{name}: {function}() is defined but never called")
    return findings


def run():
    styles, scripts, pages, tools = source_bundle()
    return (
        check_css_classes(styles, scripts, pages, tools)
        + check_markup_classes(styles, scripts, pages, tools)
        + check_css_props(styles, scripts, pages, tools)
        + check_ids(styles, scripts, pages, tools)
        + check_js_selectors(styles, scripts, pages, tools)
        + check_global_exports(scripts)
        + check_deck_members(scripts)
        + check_tool_helpers(tools)
    )


def main():
    findings = run()
    for finding in findings:
        print(f"dead   {finding}")
    print(f"deadcode: {len(findings)} findings")
    return 1 if findings else 0


if __name__ == "__main__":
    sys.exit(main())
