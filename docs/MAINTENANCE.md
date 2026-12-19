# Maintenance rules

Short rules for keeping the deck cheap to update. The editorial contract lives in
`EDITORIAL.md`; this file covers where things live and what to re-check.

## Where facts live

- **Vendor facts live in the registries.** A product's install steps, permissions, dates, prices
  and links belong in `src/content/install.data.js`, `switch.data.js` or `schools.data.js`, with
  a `date` and a `source` URL. Never state a vendor fact only in prose.
- **Evergreen prose carries no product names.** If a sentence names a vendor, it is either a
  pointer to a registry, a dated example that names its source, or a candidate to move.
- **A new product is a registry entry, not a paragraph.** Add the entry to the registries, add its
  renderer data, and let the slides point at it. Prose that introduces another product is a
  second source of truth.

## Counts and literals

- Keep a count in one place. `tools/build.py` derives `{{num:...}}`, `{{word:...}}` and
  `{{Word:...}}` tokens from the manifest, the markup or the registries (slides, track sizes,
  script and loop lines, safeguard layers, interfaces, harnesses, settings, messages). Do not
  spell the same number out in a sentence.
- `src/content/counts.json` holds only the folder-example counts; the build fails if
  `likely-moves + left-for-review` does not equal `files`.
- `README.md` describes concepts, not counts: no slide ranges, no number words describing sizes.

## Checks before you ship

- `python tools/build.py` builds `dist/agenting.html` and fails on unknown keys, bad registry
  shapes, unresolved tokens, an article missing `data-title`/`data-subtitle`/`data-kicker`/
  `data-rail`/`data-note`, a guide id with no switch entry (or the reverse), and a stylesheet or
  script that stayed external in the output. `--verbose` adds the per-slide refs report.
- `python tools/lint.py` runs the offline source gates (em-dashes, raw colours outside
  comments, headings, labels, palette example terms, README count literals, built file). Zero
  errors is the gate. It warns (never fails) on the word budget, registry entry sizes and the
  static accessibility checks: an empty `<button>`, a tablist tab missing `aria-controls` or
  `aria-selected`, an `aria-label` on an element with no role.
- `python tools/lint.py --fresh` adds warning-only freshness checks: registry dates older than the
  window (`--max-age-days`, default 180) and more than one `recommended` flag in a registry.
  Warnings never fail the build or the deploy.
- `python tools/verify.py` runs the build, both lint runs and `node --check` on every
  `src/js/*.js` (skipped with a warning when node is not on PATH). Both CI hosts call it.
