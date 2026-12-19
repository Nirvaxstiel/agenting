#!/usr/bin/env python3
"""Build and check the guide in one command: tools/build.py, tools/lint.py,
tools/lint.py --fresh, tools/deadcode.py, tools/test_deadcode.py and node --check
on every src/js/*.js when node is on PATH. Exits 1 when any step fails."""
from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent
JS_DIR = ROOT / "src" / "js"


def run_step(label, command):
    print(f"verify: {label}", flush=True)
    done = subprocess.run(command, cwd=ROOT)
    if done.returncode:
        print(f"verify: {label} failed (exit {done.returncode})", file=sys.stderr)
    return done.returncode == 0


def check_scripts():
    node = shutil.which("node")
    if node is None:
        print("verify: node not on PATH; skipping the JavaScript syntax check", file=sys.stderr)
        return True
    scripts = sorted(JS_DIR.glob("*.js"))
    print(f"verify: node --check on {len(scripts)} scripts", flush=True)
    broken = []
    for script in scripts:
        done = subprocess.run([node, "--check", str(script)], cwd=ROOT, capture_output=True, text=True)
        if done.returncode:
            broken.append(script.name)
            print(done.stderr.strip() or f"{script.name}: node --check failed", file=sys.stderr)
    return not broken


def main():
    steps = [
        ("build", [sys.executable, str(ROOT / "tools" / "build.py")]),
        ("lint", [sys.executable, str(ROOT / "tools" / "lint.py")]),
        ("lint --fresh", [sys.executable, str(ROOT / "tools" / "lint.py"), "--fresh"]),
        ("deadcode", [sys.executable, str(ROOT / "tools" / "deadcode.py")]),
        ("tests", [sys.executable, str(ROOT / "tools" / "test_deadcode.py")]),
    ]
    failed = [label for label, command in steps if not run_step(label, command)]
    if not check_scripts():
        failed.append("node --check")
    if failed:
        print("verify: failed: " + ", ".join(failed), file=sys.stderr)
        return 1
    print("verify: ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
