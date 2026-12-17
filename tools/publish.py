#!/usr/bin/env python3
"""Build the guide and publish it to the `pages` branch.

One branch serves both hosts: GitHub Pages can be pointed at any branch, and
Codeberg Pages reads a branch named `pages`. The branch holds a single file,
index.html, which is the built dist/agenting.html.

Run:  python tools/publish.py            (build, update pages, push)
      python tools/publish.py --no-push  (build and update pages only)
"""
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent
BUILT = ROOT / "dist" / "agenting.html"
BRANCH = "pages"


def git(args, data=None, quiet=False):
    result = subprocess.run(["git", *args], cwd=ROOT, input=data, capture_output=True)
    if result.returncode != 0:
        if quiet:
            return None
        sys.stderr.write(result.stderr.decode("utf-8", "replace"))
        raise SystemExit(1)
    return result.stdout.decode("utf-8").strip()


def main():
    subprocess.run([sys.executable, str(ROOT / "tools" / "build.py")], check=True)
    blob = git(["hash-object", "-w", "--stdin"], data=BUILT.read_bytes())
    tree = git(
        ["mktree"],
        data=(
            f"100644 blob {blob}\tindex.html\n"
            f"100644 blob {git(['hash-object', '-w', '--stdin'], data=b'')}\t.nojekyll\n"
        ).encode("utf-8"),
    )

    try:
        parent = git(["rev-parse", "--verify", f"refs/heads/{BRANCH}"], quiet=True)
    except SystemExit:
        parent = None
    subject = git(["log", "-1", "--pretty=%h %s", "master"])
    args = ["commit-tree", "-S", tree, "-m", f"deploy: {subject}"]
    if parent:
        args += ["-p", parent]
    commit = git(args)
    git(["update-ref", f"refs/heads/{BRANCH}", commit])
    print(f"{BRANCH}: {commit[:9]} index.html {len(BUILT.read_bytes()):,} bytes")

    if "--no-push" not in sys.argv:
        git(["push", "origin", BRANCH])
        print("pushed", BRANCH, "to every push URL of origin")


if __name__ == "__main__":
    main()
