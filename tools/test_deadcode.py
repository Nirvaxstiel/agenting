#!/usr/bin/env python3
"""Unit tests for tools/deadcode.py: pure text checks plus a repo-wide gate."""
from pathlib import Path
import importlib.util
import unittest

TOOLS = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("deadcode", TOOLS / "deadcode.py")
assert spec and spec.loader
deadcode = importlib.util.module_from_spec(spec)
spec.loader.exec_module(deadcode)


class CssTextTests(unittest.TestCase):
    def test_css_classes_reads_selectors_and_skips_at_rules(self):
        css = "/* .ghost { } */ @media (max-width: 760px) { .a, .b { color: red } } .a .c { }"
        self.assertEqual(deadcode.css_classes(css), {"a", "b", "c"})

    def test_css_props_splits_definitions_from_reads(self):
        css = ":root { --x: 1px; --y: var(--x); }"
        self.assertEqual(deadcode.css_props(css), {"--x", "--y"})
        self.assertEqual(set(deadcode.PROP_READ.findall(css)), {"--x"})


class MarkupTests(unittest.TestCase):
    def test_class_and_id_tokens(self):
        html = '<div class="a b" id="one"><div data-mount><a href="x"></div>'
        self.assertEqual(deadcode.class_attr_tokens(html), {"a", "b"})
        self.assertEqual(deadcode.id_attr_tokens(html), {"one"})

    def test_attr_names_keeps_boolean_attributes(self):
        html = '<div data-mount class="a"><span aria-live="polite"></span>'
        self.assertIn("data-mount", deadcode.attr_names(html))
        self.assertIn("aria-live", deadcode.attr_names(html))


class ScriptTests(unittest.TestCase):
    def test_class_tokens_cover_every_construction_idiom(self):
        js = (
            "node.className = 'a b';\n"
            "node.className = i ? 'c' : 'd';\n"
            "node.classList.add('e');\n"
            "el('div', 'f g', 'text');\n"
            "createElement('span', 'h');\n"
            "make('line', { class: 'i' });\n"
            "setAttribute('class', 'j');\n"
            "const tokenClass = 'tok-call';\n"
            "html += '<span class=\"k\">';\n"
        )
        tokens = deadcode.js_class_tokens(js)
        for expected in ("a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "tok-call", "k"):
            self.assertIn(expected, tokens)

    def test_attr_names_read_set_attribute_and_dataset(self):
        js = "node.setAttribute('aria-x', '1'); node.dataset.fooBar = 2;"
        self.assertEqual(deadcode.js_attr_names(js), {"aria-x", "data-foo-bar"})

    def test_selectors_skip_templates(self):
        js = "querySelector('.a'); querySelector(`#id-${n}`); closest('[data-go]');"
        self.assertEqual(deadcode.js_selectors(js), [".a", "[data-go]"])

    def test_deck_members_reads_keys_not_values(self):
        js = "window.Deck = {\n    slides, go, pad: twoDigit, current: () => current,\n  };"
        self.assertEqual(deadcode.deck_members(js), {"slides", "go", "pad", "current"})


class CheckTests(unittest.TestCase):
    def test_dead_css_class_is_reported(self):
        styles = {"a.css": ".live { } .dead { }"}
        pages = {"index.html": '<div class="live">'}
        findings = deadcode.check_css_classes(styles, {}, pages, {})
        self.assertEqual(len(findings), 1)
        self.assertIn(".dead", findings[0])

    def test_markup_class_needs_rule_or_hook(self):
        styles = {"a.css": ".styled { }"}
        pages = {"index.html": '<div class="styled hook">'}
        self.assertEqual(deadcode.check_markup_classes(styles, {}, pages, {}), ["markup class hook in index.html has no css rule or script hook"])
        self.assertEqual(deadcode.check_markup_classes(styles, {"s.js": "querySelector('.hook')"}, pages, {}), [])

    def test_unread_property_is_reported(self):
        styles = {"a.css": ":root { --used: 1; --dead: 2; } .a { color: var(--used); }"}
        self.assertEqual(deadcode.check_css_props(styles, {}, {}, {}), ["css property --dead is defined but never read"])

    def test_unreferenced_id_is_reported(self):
        pages = {"index.html": '<div id="orphan"><span id="kept">'}
        scripts = {"s.js": "getElementById('kept');"}
        self.assertEqual(deadcode.check_ids({}, scripts, pages, {}), ["id orphan in index.html is never referenced"])

    def test_selector_without_target_is_reported(self):
        scripts = {"s.js": "querySelector('.known .missing'); querySelector('[data-gone]');"}
        pages = {"index.html": '<div class="known">'}
        findings = deadcode.check_js_selectors({}, scripts, pages, {})
        self.assertEqual(len(findings), 2)
        self.assertIn(".missing", findings[0])
        self.assertIn("[data-gone]", findings[1])

    def test_unread_global_and_deck_member_are_reported(self):
        scripts = {
            "01-deck.js": "window.Used = 1; window.Unread = 2; window.Deck = {\n    live: 1, dead: 2,\n  };",
            "b.js": "window.Used; window.Deck.live;",
        }
        self.assertEqual(deadcode.check_global_exports(scripts), ["window.Unread in 01-deck.js is never read"])
        self.assertEqual(deadcode.check_deck_members(scripts), ["Deck.dead is exported but never read"])

    def test_unused_tool_helper_is_reported(self):
        tools = {"tool.py": "def used():\n    pass\n\ndef dead():\n    pass\n\nused()\n"}
        self.assertEqual(deadcode.check_tool_helpers(tools), ["tools/tool.py: dead() is defined but never called"])


class RepositoryGateTests(unittest.TestCase):
    def test_repository_has_no_dead_paths(self):
        self.assertEqual(deadcode.run(), [])


if __name__ == "__main__":
    unittest.main()
