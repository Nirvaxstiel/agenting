# Mobile navigation research memo

Branch: `design/mobile-nav`
Scope: the 390x844 phone layout (Galaxy S25 Ultra QA recording) of the single-file field guide, with the hard constraint that the desktop layout at 1440 and above must not change.

Measurements below were taken from the built page in Chrome at a 390x844 viewport (DPR 1) and at 1440x900, not estimated from the stylesheet. Box sizes are CSS pixels.

## Baseline at 390x844

| Surface | Pre-change | Notes |
| --- | --- | --- |
| `.mobile-controls` (top) | sticky, 370x62 at y=10 | brand + text Search button + theme button; 44px controls plus 8px vertical padding and border |
| `.mobile-nav` dropdown | in flow, 370x65 at y=82 (closed, two-line summary) | summary text is `Your learning route · Slide NN: <title>` |
| `.casebar` | in flow, 370x124 at y=142 | case title, status, phase-current and the 7-step phase track; scrolls away |
| `.mobile-stepbar` (bottom) | fixed, 370x62 at y=772 | two `flex: 1` controls, each roughly 171x44 |
| `.side-nav` | `display: none` | |
| `.nav-controls` footer | `display: none` | |

Frame widths: `.app-shell` has 10px side padding, so content is 370px. Inside `.slide-content` (16px padding) the slide text measure is 336px; a `.diagram` (1px border, 16px padding) has 302px of inner width.

Once a slide is scrolled, the only thing left on screen is the top `.mobile-controls` row (brand, Search, theme) and the bottom stepbar. Neither says which slide is open, and the `.mobile-nav` dropdown, the casebar and the slide title have all scrolled off the top. That is the chore the owner described.

At 1440x900 the shell is `236px 854px 286px`, the casebar is 854x78 and `.mobile-controls`, `.mobile-nav` and `.mobile-stepbar` are all `display: none`.

## (a) Staying oriented and going back up

### Option A: sticky compact casebar

Make `.casebar` sticky under the top bar at `max-width: 760px`, and compact it: keep the case title and `phase-current`, shrink the phase track to the 4px lines (or hide it).

- What the reader sees: the running-example case name plus the current phase (`PLAN`, `REVIEW`), and the phase buttons still jump to their phase's slide.
- Vertical cost: 44 to 60px for a compact strip (case title plus `phase-current`); with the bottom bar at 72px that is 181 to 197px of pinned chrome out of 844 (21 to 23%). If the current 124px casebar were pinned unchanged, it would be 261px (31%).
- What it does not show: the slide number and slide title. It answers "which phase of the case" rather than "which slide am I on".
- Desktop at 1440: none, if scoped to `max-width: 760px`.
- Implementation cost in this codebase: CSS only, but the sticky `top` offset has to track the height of the bar above it. Today that is the `.mobile-controls` row, whose height is content-driven (62px pre-change, 47px after the brand-only row). A shared custom property would be needed if either bar's padding changes. Compacting `.phase-step` below 44px also removes the existing 44px touch target.

### Option B: sticky progress line inside the sticky bar

Add a 3px line showing `(slide + 1) / total` across the top edge of the top bar or bottom bar, optionally with a `07 / 59` text readout.

- What the reader sees: a line that shows position, optionally with a slide number; no title, and no jump control ("going up" still means scrolling to the top unless the dropdown is also made reachable).
- Vertical cost: 3px if the line overlays an existing bar edge (zero if on the top edge of the fixed bottom bar); about 18 to 24px if a text row is added.
- Desktop at 1440: none, if it is a mobile-only element.
- Implementation cost: CSS cannot compute slide position, so this needs a small new element in `src/index.html` and one update in `src/js/01-deck.js` `go()` (next to `dom.count.textContent` at line 324). Low risk, but it touches shared JS for a mobile-only affordance.

### Option C: sticky dropdown summary (recommended)

Make the existing `details.mobile-nav` sticky at `top: 0` and let the top `.mobile-controls` row stop being sticky. Once the brand row scrolls away, the summary pins as the only sticky top element.

- What the reader sees: `Your learning route · Slide NN: <title>`, already updated on every slide by `Deck.go` (line 351). One tap opens the full route list; `revealActiveNav()` already centres the current item (lines 275-287), and choosing an item already closes the dropdown (line 393).
- Vertical cost: measured 65px on a 390px screen with a long title that wraps to two lines (about 44px when the title fits one line: 12px padding top and bottom, ~18px line, 2px border). It replaces the old 62px sticky top bar, so pinned chrome is 65 + 62 = 127px (15% of 844) plus the 10px bottom inset. At page top, brand row 47 + summary 65 + margins is about 15px less than the old 62 + 65 stack, because the brand row is shorter without its two buttons.
- Desktop at 1440: `.mobile-nav` is `display: none`; verified in Chrome that all mobile containers stay hidden and the desktop grid and casebar are unchanged.
- Implementation cost: CSS only. No JS change: the summary text, active-item reveal and close-on-select already exist. Trade-offs: opening the dropdown overlays the slide (list capped at 48vh) and a long title wraps to two lines; there is no graphical progress bar, only the text readout.

### Recommendation

Option C. It is the smallest change that answers both complaints at once: the title and slide number stay on screen at any depth, and "going up" becomes one tap on a pinned summary that opens the full route list. It costs about the same top-of-screen height as the bar it replaces, needs no JS, and is disabled on desktop by the existing `.mobile-nav { display: none; }` rule.

If a visual progress cue is wanted later, add Option B as a 3px line on the top edge of the bottom bar: zero extra vertical cost, and it complements the summary rather than replacing it.

## (b) Mobile controls redesign

### Proposed bottom bar

```
390px viewport, bar 370x62 at y=772 (10px inset, 8px padding, 8px gap)
+----------------------------------------------------------+
| [<-- Previous] [Next -->]           [search]     [theme] |
|    86x44         62x44               44x44        44x44  |
+----------------------------------------------------------+
```

Measured in Chrome at 390px:

| Control | Size | Position | Notes |
| --- | --- | --- | --- |
| Previous | 86x44 | x=19 | `flex: 0 1 auto`, content-sized, `padding: 6px 8px` |
| Next | 62x44 | x=113 | same; at the last slide the label becomes `You are at the end` (130x44) and still fits with 32px to spare before search |
| Search | 44x44 | x=275 | icon-only `⌕`, `aria-label="Search"`, pushed right with `margin-left: auto` |
| Theme | 44x44 | x=327 | existing 44px `tool-button icon` |

- All four targets are at least 44x44, with an 8px gap. Previously the bar had two full-width buttons (~171x44 each) and only two controls.
- Navigation stays on the left, utility controls on the right; the 100px gap between Next and Search in the normal state separates the groups so a mis-tap at the bar's edge is less likely.
- The bar keeps its existing fixed inset and the `.app-shell` bottom padding (`5rem` = 80px) still clears the 62px bar plus its 10px offset. A future pass can replace `bottom: var(--s4)` with `max(var(--s4), env(safe-area-inset-bottom))` for gesture bars.

### What happens to the top `.mobile-controls` row

The second sticky top bar is not needed once search and theme live in the bottom bar. It becomes a brand-only row: 47px tall, in normal flow, and it scrolls away. The only pinned top element is the sticky dropdown summary from Option C, which now carries the progress information.

No second bar, one sticky top element and one fixed bottom bar. Desktop is unaffected because all three containers (`.mobile-controls`, `.mobile-nav`, `.mobile-stepbar`) are `display: none` above 760px. The moved buttons keep their `data-search-open` and `data-theme-toggle` hooks; `03-palette.js` uses event delegation on `[data-search-open]` and `09-theme.js` uses `querySelectorAll('[data-theme-toggle]')`, so there is no desktop dependency on their old location.

## (c) Diagrams at 390px

Both examples live in `src/content/atlas.html` (the harness diagram on the `harness` slide and the DAG on the `plan` slide). Both are edge diagrams: the JS in `src/js/10-diagram-edges.js` measures each `[data-node]` box with `getBoundingClientRect()`, appends an absolutely positioned SVG layer (`.diagram-edge-layer`, `inset: 0`, `z-index: 1`) and draws paths and arrowheads between those boxes. The markup's own arrow glyphs are hidden by `.diagram--edges .arrow { visibility: hidden; }`; the SVG is the only connector.

### Why they failed

1. **The rows stayed multi-column at 390px.** `.diagram-row` always uses `--diagram-cols`. The base value is `minmax(0,1fr) 1.6rem minmax(0,1fr) 1.6rem minmax(0,1fr)` (three boxes with two 25.6px arrow tracks). Before this change, `07-responsive.css` only collapsed `.diagram.cols-4` at 760px. The harness diagram has no `cols-*` class and the plan diagram is `cols-2`; both kept their multi-column rows on the phone.
2. **The harness boxes were 73px wide.** With 302px of diagram width, two 25.6px arrow tracks and four 8px column gaps, each of the three columns is 72.94px. `.diagram-box` had `padding: 12px 16px` and `min-height: 88px`, leaving about 41px for text. Measured pre-change box sizes at 390px: 73x102, 73x158, 73x88 in the first row; 73x120 and 73x104 in the second. "Agent system" and "Generates proposals" wrap and grow the boxes into tall, narrow towers, and `.diagram-row.from-2` put the Tools box in column 3, leaving the first two columns empty (about 107px of dead space on the left).
3. **The plan DAG had 105px-wide boxes and a squeezed branch area.** `.cols-2` resolves to two boxes of (302 - 25.6 - 16) / 2 = 130px minus padding; measured box sizes were 105x88 and 105x104 in the top row. `08-diagram-edges.css` loaded after `07-responsive.css` and forced `.diagram--edges .branch-grid` back to `repeat(3, minmax(0, 1fr))` at 760px, then to one column at 520px with `2.6rem` (41.6px) side padding for the SVG lanes. At 390px the three branch cards measured 251px wide in one column, and the fan row still held three arrow glyphs in three columns.
4. **The SVG layer was drawn for that squeezed geometry.** Edges anchor 3px outside each box (`END_GAP = 3`) with an 8px arrowhead. In the harness's 73px columns the gap between adjacent boxes is 25.6px + two column-gap halves, so the direct curves have little room and lane routing (`LANE_INSET = 7`, `LANE_SPACING = 4`) packs paths into the diagram padding. In the one-column plan layout the three branch-to-`reviewplan` edges converge on a single box through narrow side lanes. Because the SVG is `z-index: 1` over boxes that create no stacking context, any routed path that crosses a box paints over its border or text. The JS sizes its lanes from `element.clientWidth` and redraws on every resize (`ResizeObserver`), so a scroll wrapper would not line up either.
5. **Arrow direction was only fixed for one variant.** `07-responsive.css` rotated arrows only for `.diagram.cols-4`; the plan's vertical `↓` between inventory and classify and the harness's horizontal `→` / `↔` had no phone treatment. For edge diagrams the arrows were hidden anyway.

### Options

**Option 1: vertical stack with labelled connectors.** One column, each step full width, with explicit per-step connectors ("depends on", "then") and a fan that still shows the three parallel branches as siblings. This is the most faithful to the DAG's meaning, but it needs mobile-specific markup or JS (the HTML has one arrow glyph between groups, not six labelled edges), so it is not a CSS-only change and would duplicate content the desktop view draws geometrically.

**Option 2: collapse the SVG below 760px and keep the text order (recommended, implemented).** Below 760px hide `.diagram-edge-layer`, show the markup's fallback arrows, stack every `.diagram-row` to one column, reset the `from-2` / `from-3` column offsets, rotate horizontal arrows 90 degrees so `→` and `↔` read as `↓` and `↕`, keep only the middle `↓` of the three-glyph fan, and remove the side-padding lane hack and the 3-column branch override.
- Measured after the change at 390px: the harness diagram is one 302px column with boxes 302x64 and arrows visible and rotated; the plan is one 302px column, branch cards 302x77 stacked, the fan shows a single `↓`, and the SVG layer is `display: none`.
- Cost: pure CSS in two files. Trade-off: the fan of three branches reads as a list rather than a fork, and the three branch-to-`reviewplan` edges are implied by order instead of drawn. The diagram key already explains that `↓` means "depends on", and the text order (inventory, classify, three branches, review the plan, execute) is the dependency order.

**Option 3: scrollable diagram strip.** Keep the desktop grid and give the diagram a `min-width` around 640-700px inside an `overflow-x: auto` wrapper. Boxes would stay around 200px wide and the geometry would be preserved, but half the graph is off-screen and needs horizontal panning, and the absolute SVG layer is sized to the scrollport's `clientWidth` with `inset: 0`, so it would have to be resized to `scrollWidth` or moved into an inner wrapper in `10-diagram-edges.js`. More code, worse reading flow, and the least accessible option on a phone.

### Recommendation

Option 2. On a phone the diagrams should read as a clear sequence of full-width blocks with visible direction; the desktop geometry adds nothing when every box is 73px wide. If the owner later wants the parallel branches drawn explicitly, Option 1 is the right next step and can reuse the same stacked layout.

## Implementation (mobile-only, separable from the memo)

Changes are confined to mobile-only markup and `max-width: 760px` media queries. No JavaScript was changed.

- `src/index.html`
  - `.mobile-controls` now contains only the brand link (and `aria-label="Guide brand"`).
  - `#mCmdkOpen` (icon-only `⌕`, `aria-label="Search"`) and `#mThemeToggle` moved into `.mobile-stepbar`.
  - `.mobile-stepbar` `aria-label` is now "Slide navigation and guide tools".
- `src/styles/07-responsive.css`, inside the existing `@media (max-width: 760px)` block
  - `.mobile-controls` (no longer sticky), `.mobile-stepbar`, `.mobile-stepbar .control`, `.mobile-stepbar .search-open`, `.mobile-stepbar .search-glyph`.
  - `.mobile-nav` gains `position: sticky; top: 0; z-index: 30;`.
  - Replaced the old `.diagram.cols-4` rules with the stacked diagram block: `.diagram, .diagram.cols-2, .diagram.cols-4`, `.diagram-row`, `.diagram-row.from-2 > :nth-child(n)`, `.diagram-row.from-3 > :nth-child(n)`, `.diagram-row > .arrow`, `.diagram-row > .arrow.at-3`, `.diagram:not(.cols-2) .diagram-row:not(.diagram-link):not(.diagram-fan) > .arrow`, `.diagram-row.diagram-fan`, `.diagram-box`.
- `src/styles/08-diagram-edges.css`, inside `@media (max-width: 760px)`
  - `.diagram-edge-layer { display: none; }`, `.diagram--edges .arrow { visibility: visible; }`.
  - Removed the 760px three-column `.branch-grid` override and the 520px `padding-left/right: 2.6rem` block.
- `docs/research/mobile-nav.md`: this memo.

Desktop checks at 1440x900 after the change: `.app-shell` grid still `236px 854px 286px`; `.mobile-controls`, `.mobile-nav`, `.mobile-stepbar` all `display: none`; `.casebar` 854x78; `.diagram-row` still `minmax(0px, 1fr) 25.6px minmax(0px, 1fr) 25.6px minmax(0px, 1fr)`.

## Verification

```
$ python tools/build.py
agenting.html: 786,273 bytes, 59 slides -> C:\Users\Kei\.hermes\worktrees\agenting\mob\dist\agenting.html
version.json: 30 commits, head 4c2074f
...

$ python tools/lint.py
warn   28 slides over 350 words (worst: intro 784, first-run-install 710, size 672, run-local 637, first-run-access 597)
warn   10 slides under 250 words (starting-point 90, model 114, obstacles 119, execute 171, inspect 172)
warn   install.data.js: opencode 274w, claude-code 405w, copilot 327w, codex 353w, hermes 360w
warn   schools.data.js: subagents 310w, orchestrator 305w, agent-teams 275w, frameworks 270w, org-charts 280w
warn   switch.data.js: opencode 310w, claude-code 311w, copilot 356w, codex 325w, hermes 343w
lint: 59 articles, 0 errors, 5 warnings

$ grep -c '—' src/styles/*.css src/js/*.js
all files: 0
```

(The grep exits 1 because there are no matches; every stylesheet and script reports 0.)
