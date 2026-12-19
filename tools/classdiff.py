#!/usr/bin/env python3
"""Report CSS class tokens added and removed between a base revision and the
working tree: selectors in src/styles/*.css, class attributes in
src/content/*.html, and className/classList/el() strings in src/js/*.js.
Usage: python tools/classdiff.py [base-rev]
The base defaults to merge-base(HEAD, origin/master), else HEAD~1. Exits 0."""
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent
SOURCES = ("src/styles/*.css", "src/content/*.html", "src/js/*.js")

CLASS_RE = re.compile(r"\.(-?[A-Za-z_][\w-]*)")
ATTR_RE = re.compile(r"""class\s*=\s*(["'])(.*?)\1""", re.S)
JS_RES = (
    (re.compile(r"""className\s*=\s*(["'])(.*?)\1"""), 2),
    (re.compile(r"""classList\.(?:add|remove|toggle|contains)\(\s*(["'])(.*?)\1"""), 2),
    (re.compile(r"""\bel\(\s*(["'])[^"']*\1\s*,\s*(["'])(.*?)\2"""), 3),
)


def css_classes(text):
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    found = set()
    for match in re.finditer(r"([^{}]+)\{", text):
        prelude = match.group(1).strip()
        if not prelude or prelude.startswith("@"):
            continue
        found.update(CLASS_RE.findall(prelude))
    return found


def html_classes(text):
    found = set()
    for _, value in ATTR_RE.findall(text):
        found.update(value.split())
    return found


def js_classes(text):
    found = set()
    for regex, group in JS_RES:
        for match in regex.finditer(text):
            found.update(match.group(group).split())
    return found


def parse(name, text):
    if name.endswith(".css"):
        return css_classes(text)
    if name.endswith(".html"):
        return html_classes(text)
    if name.endswith(".js"):
        return js_classes(text)
    return set()


def tree_classes():
    found = set()
    for pattern in SOURCES:
        for path in sorted(ROOT.glob(pattern)):
            try:
                found |= parse(path.name, path.read_text(encoding="utf-8"))
            except OSError:
                continue
    return found


def git(*args):
    done = subprocess.run(["git", "-C", str(ROOT), *args], capture_output=True, text=True)
    if done.returncode:
        raise RuntimeError(done.stderr.strip() or "git failed")
    return done.stdout


def resolve_base(argument):
    if argument:
        return argument
    try:
        return git("merge-base", "HEAD", "origin/master").strip()
    except Exception:
        try:
            return git("rev-parse", "HEAD~1").strip()
        except Exception:
            return None


def base_classes(rev):
    found = set()
    try:
        listing = git("ls-tree", "-r", "--name-only", rev).splitlines()
    except Exception:
        return found
    for name in listing:
        if not (name.startswith("src/styles/") and name.endswith(".css")
                or name.startswith("src/content/") and name.endswith(".html")
                or name.startswith("src/js/") and name.endswith(".js")):
            continue
        try:
            found |= parse(name, git("show", f"{rev}:{name}"))
        except Exception:
            continue
    return found


def report(base_rev, before, after):
    added = sorted(after - before)
    removed = sorted(before - after)
    print(f"base: {base_rev or '(none)'} ({len(before)} classes)")
    print(f"worktree: {len(after)} classes")
    print(f"added: {len(added)}")
    for name in added:
        print(f"  + {name}")
    print(f"removed: {len(removed)}")
    for name in removed:
        print(f"  - {name}")


def main():
    argument = sys.argv[1] if len(sys.argv) > 1 else None
    try:
        base_rev = resolve_base(argument)
        before = base_classes(base_rev) if base_rev else set()
        after = tree_classes()
        report(base_rev, before, after)
    except Exception as error:
        print(f"classdiff: {error}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
