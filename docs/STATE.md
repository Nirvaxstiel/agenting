# State of the guide

Written for whoever picks this up next, human or agent. Read this first, then `README.md`,
then `EDITORIAL.md`. `docs/DECISIONS.md` records what was decided and what was rejected.

## What this is

"Your AI Subscription Can Do More" is an interactive field guide to AI agents for someone starting
from zero. One self-contained HTML page, four tracks, and a slide count read from the manifest
(52 at the time of writing). The point is not to sell a
workflow; it is that the reader understands the machinery, the options, and the trade-offs.

North star: **understand the machinery, understand your options, make your own choice.**

## Current state (2026-12-17)

- 52 slides today, numbered 00 to 51, in four tracks. The count comes from `src/content/slides.json` and is never typed in prose; slide order and numbers also come from the manifest. Numbers are absolute, not per track, and are never written by hand in source.
- Build: `python tools/build.py` writes `dist/agenting.html` (about 610 KB, no dependencies). Images in `src/assets/` are base64-inlined by the build.
- 22 commits on `master` before this documentation pass. `dist/` and `reference/` are ignored.

| Track | Slides | What it covers |
|---|---|---|
| Understand | 00 to 18 | One Downloads folder, twelve files, from request to verified result; capabilities and their cost, routing and economics, the cost of convenience |
| Build | 19 to 40 | The whole script first, then `print` to a working loop in Python, where the text inputs go, instructions that become a script, version control and worktrees |
| Run locally | 41 to 49 | What weights are, quantization, memory, local inference trade-offs |
| The whole map | 50 to 51 | Capstone: one task through the eight moves; then the concept graph, clickable index of every slide, closing choice |

## Source layout

```
src/index.html            shell, rail, inspector, palette markup, script order
src/styles/01..09         tokens, shell, components, palette, tracks, runtime, responsive, scroll, diagram-edges, motion
src/js/01-deck.js         engine: slides, rail, case bar, inspector panels, keyboard nav
src/js/02-route.js        hash routing, deep links #slide-N~anchor, history push
src/js/03-palette.js      Ctrl+K / Cmd+K search over every passage
src/js/04-code.js         Python token highlighting for .code blocks
src/js/05-loop-demo.js    the five-stage step-through on slide 24
src/js/06-boot.js         starts the deck
src/js/07-concept-map.js  concept graph on slide 42
src/js/08-code-map.js     clickable overview blocks on the whole-program slide
src/js/09-theme.js        light and dark theme toggle, persisted choice
src/js/10-diagram-edges.js  SVG edge layer drawn over the diagram arrows
src/content/*.html        slide markup, one file per track
src/content/slides.json   slide manifest: track and group order, slide keys; build derives numbers
src/content/counts.json   named prose counts (files, likely-moves, left-for-review, messages); build spells them out
src/content/*.data.js     per-slide inspector data (state, related, roadblocks)
src/content/tracks.js     DECK_TRACKS and DECK_NAV: labels, case bars, phase bars
src/assets/interfaces/    six product screenshots (WebP, 720 px) embedded on slide 00
tools/build.py            inliner, stdlib only
EDITORIAL.md              the editorial contract every slide has to pass
TODO.md                   local working list, untracked on purpose
```

## Invariants worth not breaking

- No em-dashes anywhere in `src/`. Use colons, commas, parentheses, full stops. This was an
  explicit correction from the owner.
- Running example numbers live once in `src/content/counts.json` (currently 12 files, 9 likely moves, 3 left for review, 9 messages). Prose and data strings use `{{word:name}}` / `{{Word:name}}` / `{{num:name}}` so the number is spelled out or printed from that file. Slide counts use `{{word:track:<id>}}` and `{{word:slides}}` from the manifest; script line counts are counted from the code blocks by the build.
- Every slide source `<article>` has `data-key`; the build assigns `data-slide` (its index in manifest order) and `data-track` (the manifest track id). Source prose and data files use keys (`{{slide:key}}`, `{{num:key}}`, or a quoted `"{{num:key}}"` in JS); the build resolves them to numbers. Consequence: `#slide-N` deep links shift when a slide is inserted before N, because the numbers are manifest positions.
- Lesson slides 16 to 23 carry a `.script-ref` link to the block on slide 15 that builds them (`#slide-15~blk-<name>`), written in source as `#slide-{{num:whole-program}}~blk-<name>`.
- Links are `data-go="{{num:key}}"` in source, resolved to `data-go="N"` (handled by one delegated listener in `01-deck.js`). The key must exist in the manifest. The index on the closing map slide (slide 51 today) is hand-kept in `map.html`: buttons grouped under headings that must match the manifest group names and order. It is not generated from `DECK_NAV`; the rail navigation is. `tracks.js` (`DECK_NAV`, `phaseForSlide`) and `map.data.js` are keyed by manifest keys, and the build fails on an unknown key.
- Script load order in `src/index.html` matters: content, then data, then modules, then boot.

## How to check a change

1. `python tools/build.py`.
2. Grep the built file: slide count, `—` count must be 0, placeholder artefacts must be 0.
3. Open `dist/agenting.html#slide-N` in a browser and look at it, desktop width and 420 px.
4. The browser harness in this environment is a fresh profile; no logins involved.

## Known open work

- Batches A to E of the curriculum audit (`docs/research/curriculum-audit.md`) are applied.
  Batch F, the proposed context, memory and skills material, is still a proposal awaiting the
  owner's decision.
- Nothing is committed without the owner saying so.

## Reviews so far

Three external reviews have been processed. All three are summarised in `docs/DECISIONS.md`:
what was accepted, what was challenged, and why. Review 3 was implemented as the interface
strip on slide 00; the placement audit is kept in `docs/research/placement-audit.md` as a
superseded historical record.
