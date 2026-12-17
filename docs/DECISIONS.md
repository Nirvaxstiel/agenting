# Decisions

One entry per decision that would be expensive to reverse or easy to forget. Newest last.
Format: what was decided, why, and what was rejected.

## Structure

**Split source, single output.** Content, styles and modules live in `src/`; `tools/build.py`
inlines them into one HTML file. Reason: the file gets sent to people, but editing a single
270 KB HTML file is not maintainable. Rejected: keeping one file.

**Four tracks, one flat slide index.** Tracks are a reading order, not separate pages. Reason:
the rail, search, deep links and history all address slides by one number.

**Track order: case study, build, local models, map.** Reason: the case study gives a
beginner the vocabulary before any code; the build track then takes the same loop apart; the
map closes. Rejected: opening with the build track.

**Overview first, then pieces, then the same script again.** Slide 15 shows the whole script
with hints; slides 16 to 23 build one part each; slide 24 returns to the same script with the
loop lines marked. Reason: a reader needs the shape before the parts. This came from owner
feedback on an earlier flat sequence.

**Editorial contract as a file.** `EDITORIAL.md` holds the ten rules, the voice table and the
teaching pattern. Reason: tone is a gate, not a mood. Every content change is checked against
it (banned words, exclamations, hype, unlabelled opinion).

## Interaction

**Ctrl+K palette over a passage index.** Searches titles, headings, paragraphs, list items,
table cells, code blocks, roadblocks and related concepts; multi-token AND with a partial
fallback. Reason: the owner asked for the documentation-site pattern, with previews.

**History and deep links.** `#slide-N~anchor`, pushed on every navigation, `history.scrollRestoration`
set to manual, back and forward buttons plus Alt+arrows. Reason: the owner asked to be able to
walk back and forth through their own trail.

**Inlay hints instead of a two-column code table.** Code is highlighted Python with `.hint`
notes floated after the line. Reason: the table read like a spreadsheet; an IDE-style hint is
the pattern readers already know.

**Code blocks and lessons are not rendered side by side.** Rejected: cloning a lesson into a
side panel. The lessons share the DOM and carry ids (the loop demo); a clone would collide and
be cramped. Instead slide 15 has six shaded blocks; hovering previews the lesson's title and
subtitle in a fixed toast; clicking opens the lesson; the first line of each block is
focusable. Mobile hides the toast and a tap opens directly.

**Closing map slide with a concept graph.** Slide 40 has twelve nodes and twelve edges, one
node per idea, every node backed by a slide. Selecting a node highlights its neighbours and
shows a note with an open button. The chip index underneath is the fallback list. Rejected:
a graph on every slide, or replacing the chip list.

## Content corrections

**Windows first in the command-line slide.** `dir`, `mkdir`, `move`, `copy`, with the macOS
and Linux names in a second column. Added a callout for Microsoft Coreutils for Windows
(`winget install Microsoft.Coreutils`), with the caveat that some names collide with
PowerShell aliases. Reason: the audience is Windows beginners; Unix commands were being shown
without qualification. Verified against learn.microsoft.com/en-us/windows/core-utils/overview.

**Image models: diffusion is one approach.** Slide 36 no longer says an image model removes
noise as a definition; it says most do today, that this is diffusion, and that other
architectures exist.

**Slide 24 table row renamed.** "Permission checks" became "Argument and path checks", because
slide 21 already teaches the allow-list; what is missing is checking the arguments.

**Atlas 14: the product table stays, with a statement above it.** Names are kept as examples;
the lead now says the field moves fast, the names are a snapshot, and the left column is the
part that stays true. Rejected: moving volatile content into a separate section (invites the
drift it claims to prevent) and dating the table (owner preferred the statement).

**Lesson slides point back at the script.** Slides 16 to 23 each open with a small link to the block of slide 15 that builds them (`#slide-15~blk-setup`, `blk-ask`, `blk-tools`, `blk-loop`, `blk-check`, `blk-call`). Same mechanism as the deep links: the block flashes when you arrive. No new slides.

**Interface strip on slide 00 (review 3).** Seven cards above the agent definition: our own script, then six official screenshots (Codex CLI in a terminal, VS Code with Copilot, Codex in the ChatGPT desktop app, Claude in Slack, GitHub Copilot app on desktop and phone, a Copilot session started from a GitHub issue). Images are WebP at 720 px, base64-inlined from `src/assets/interfaces/`. Every caption is dated "screenshots as of December 2026" and links the source page. Rejected: a new numbered slide (global renumber), the owner's original links (Cursor rebranded to Grok Build 2026-11-30; ChatGPT agent mode removed), and Anthropic's stylised Claude Code terminal image (not a real screenshot). Also: slide 02's AI assistance card now names autocomplete and editor suggestions, slide 25 no longer lists "a desktop interface" as what a product adds, and slide 26's subtitle no longer calls the command line "the natural interface".

**Pages are built by a GitHub Actions workflow, not a `pages` branch (2026-12-17).** The branch worked on both hosts but forced a second branch in the repository and a default-branch change on Codeberg. The workflow builds on push to master and deploys `dist/agenting.html` as `index.html`. Codeberg is now a source mirror; its Pages site is gone with the branch.

**Rail, case bars, kickers and the brand renamed (2026-12-17).** Understand, Build, Run locally, plus the map. Kickers now carry the same track word (UNDERSTAND, BUILD, RUN LOCALLY). The page title, brand mark and the first slide's title are "Your AI subscription can do more". Reason: the old names described format and topic, not what the reader gets. The remote repository is already named `agenting`; the local folder keeps its old name to avoid breaking paths in docs and notes.

## Reviews

**Review 1 (2026-12-16).** Asked for a full-program overview, a cleaner build sequence,
interactive teaching, local models track, and a split repository. All built.

**Review 2 (2026-12-17).** Eight of its technical points were already addressed (MCP not
oversold, quantization caveats, model/agent/harness boundaries, allow-list step, variables
before the loop). Accepted: Windows command prompt, diffusion qualifier, slide 24 wording,
atlas 14 statement. Challenged: a persistent code panel, separating volatile content, naming
track 3 "Run", re-sequencing the build track, consolidating navigation.

**Review 3 (2026-12-17, implemented).** "Make agents recognisable before defining them": show
familiar agent interfaces (script, IDE, terminal, desktop, browser, chat app, platform) with
real screenshots before any formal definition. Settled as the seven-card interface strip on
slide 00, recorded under "Interface strip on slide 00" above. Still open: whether seven
examples is more than a contrast needs, and whether the guide still privileges terminal
agents. The placement audit at `docs/research/placement-audit.md` records the analysis before
the strip and is superseded.

## Design language

**One radius, shadow, border and ink scale (B3, 2026-12-17).** The owner reported the nav
panel mixing right angles, curves and shadows. Four rules now cover the whole stylesheet set,
stated in a comment at the top of `src/styles/01-tokens.css`:
(radius) five steps, `--r-xs` 4px for kbd, inline code and chips; `--r-sm` 8px for buttons,
nav items and items nested inside a card; `--r-md` 12px for cards, panels and callouts;
`--r-lg` 16px for the shell cards (rail, deck, inspector) and the palette; `--r-pill` for
fully round elements. Every former raw radius snapped to the nearest step, 13 values gone.
(shadow) exactly two tiers: `--shadow-card` on surfaces resting on the page background
(rail, deck card, inspector, casebar, mobile nav and controls), `--shadow-pop` on overlays
(palette, toast), and none on in-card elements; the inset accent bars on focused code lines
and active loop stages are focus indicators, not shadows. (border) 1px `--line` for
separators, hairlines and cards, 1px `--line-strong` for interactive controls; the 3px
callout accent bar and the 3px roadblock warning bar are the only heavier edges. (ink) the
one-to-one colour tokens of B1 collapsed onto `--ink-1..5` dark to light, steps 1 to 3
passing 4.5:1 for body copy, step 4 passing 4.5:1 for muted text and step 5 reserved for
faint and decorative text at 3:1 or better; lines collapse to `--line` and `--line-strong`.
Accent, warning, good, terminal, code surfaces and syntax hues keep their tokens.
Rejected: keeping the 13 raw radii; a third shadow tier for the toast; renaming `--line`
to `--line-1..3` (the border rule names the two weights it uses); snapping `--hint-glyph`
onto the ramp (its lightness is far from every step and it is decorative); a 2px border on
`.diagram-box.emphasis` (emphasis is now carried by the accent border colour and the soft
fill, so one weight rules); dropping the dashed border on `.diagram-return` (dashed marks
the return path, a meaning, not a leftover).
Also in this pass: the rail header fits the 210px rail. The brand clamps to two lines, the
history buttons and Search sit on one row and the Ctrl K kbd stays inline, so
`scrollWidth - clientWidth` is 0 at 1440, 1120, 900 and 760px. Rejected: hiding the Search
word or the kbd at narrow rails.

**Dark theme follows the system and remembers a choice (B4, 2026-12-17).** The guide now
has a dark theme with a toggle in the rail header (`#themeToggle`, plus `#mThemeToggle` in
the mobile controls because the rail is hidden at 760px and below). Tokens are layered:
the `:root` block is the unchanged light theme; the dark values are written once as
private `--d-*` tokens and mapped onto the semantic tokens both by
`@media (prefers-color-scheme: dark) :root:not([data-theme="light"])` (the system default
until the reader chooses) and by `:root[data-theme="dark"]` (an explicit choice, which
wins over the media query). `color-scheme` is set per theme so native scrollbars and form
controls follow. Dark is a neutral ramp (`#0f1419` page, `#171d23` surface), not inverted
white: the teal accent lightens to `#58c0c9` and links to `#93d7dd`, the primary button
flips to dark ink on light teal, the terminal stays green-black next to neutral code
blocks, the amber mark becomes a deep amber chip, and card/pop shadows get heavier.
`src/js/09-theme.js` runs in `<head>` after the stylesheets so a stored choice (key
`agenting-theme`) and the `<meta name="theme-color">` background are set before first
paint; with no stored choice it removes `data-theme` and lets the CSS media query follow
the system, updating the meta and `aria-pressed` on the `prefers-color-scheme` change
event. Clicking the toggle stores an explicit `light` or `dark`. The theme-color meta has
no literal colour in `index.html`; the module fills it from the active `--bg` token.
Measured dark contrast: body ink 15.65:1, paragraph ink 8.27:1, muted text 6.02:1, code
text 11.98:1, accent 7.92:1, accent link 10.52:1, terminal text 14.41:1, mark 6.33:1.
The rail does not overflow at 1440, 1120, 900 or 760px. Rejected: storing a resolved
system value as an explicit choice (would stop following the OS changes), keeping a raw
hex in the theme-color meta, writing the dark values three times.

**Two deliberate palettes: paper light and cyberpunk dark (B5, 2026-12-17).** Light was a cool grey ramp (`#f4f5f6`) next to a teal-tinted dark; the owner asked for light to feel as designed as dark, naming a paper mode and a NieR: Automata feel, with dark closer to a Ghost in the Shell scheme. Both remain inspirations, not copies. Light is now warm paper: page `#f2ecdd`, surface `#fbf8ef`, soft `#f5f0e2`, sunken `#ece5d3`; a sepia-olive ink ramp (`#2a2519` to `#867b62`); warm hairlines (`#d9d0b9`, strong `#b9ad90`); a muted ink-teal accent (`#2f6b63`, links `#1f524b`, soft `#e6ede0`) that stays calm on cream; amber warning and sage good washes; a dark ink terminal (`#221f17` with a cream ink and amber prompt) that reads as print on paper. Dark is now blue-black cyberpunk: page `#060c13`, surface `#0c1621`, soft `#112132`, sunken `#09121b` (a deeper stack than the old neutral ramp); cool ink ramp (`#e6f2f6` to `#6c8494`); cyan-cast hairlines (`#162a3b`, strong `#24425a`); a cyan glow accent (`#55dfd5`, links `#9df2e8`, soft `#0c2b30`) and a near-black teal terminal (`#03100f`) kept distinct from the blue-black code surfaces (`#0a141e`). The same 48 tokens exist in both themes; only colour values and the palette comments in `src/styles/01-tokens.css` changed, with radii, shadow geometry, layout and scrollbars untouched. Measured contrast, light then dark: body ink on page 12.94 / 17.20; paragraph ink 9.42 / 13.99; muted 5.13 / 7.61; faint 3.55 / 5.02; code text 9.82 / 13.23; accent text 5.81 / 11.20; accent link 8.36 / 14.14; terminal ink 12.89 / 16.46; mark ink 9.34 / 5.91; syntax 5.33 to 7.08 / 8.39 to 11.52; callout paragraphs 6.33 to 6.46 / 7.47 to 8.16. A live scan of every visible text element on slides 0, 11, 24 and 29 found no ink on a same-colour surface in either theme (light minimum 3.33, dark 4.68; the only elements below 4.5 are ink-5 decorative labels and hints, still 3:1 or better). Rejected: copying the NieR cream and olive hexes or its chrome (inspiration only); keeping the cool grey light ramp; a neutral grey dark ramp; a pure black dark page (blue-black leaves room for the surface stack); an olive or rust light accent (teal sits beside both amber warning and sage good without colliding); a light-theme terminal that matches the code blocks (kept dark so the terminal stays distinct in both themes).

**Pale paper ramp, flat slide head, content-hugging inspector (B6, 2026-12-17).** The owner reported the merged light theme read as an abomination, with some paper colours too deep, a halo band under each article title, and asked the explore card to stop stretching to the full column height. Light ramp lifted: page `#f7f3e8`, surface `#fdfbf6`, soft `#faf7ef`, sunken `#f1ecdf` (was `#f2ecdd`, `#fbf8ef`, `#f5f0e2`, `#ece5d3`); `--ink-inverse` and the glass and toast surfaces follow the new surface; the code sheets lift one notch (`--code-bg` `#f7f3e6`, `--code-hover` `#efe9d8`, `--code-focus` `#e9f0e2`, `--code-preview` `#efeee0`, `--link-hover` `#edf2e5`, `--runbox-head` `#f2eddd`); hairlines eased to `#e0d8c5` (1.37:1 on surface, was 1.45:1) and `--line-strong` to `#bfb59b` (1.97:1, was 2.09:1). The rail's open group now sits on the softer step through two new nav tokens: light `--nav-tint` is `--surface-soft` and `--nav-hover` is `--surface-sunken` so a hovered item still reads inside the tint, while dark maps them to the old `--d-surface-sunken` tint and `--d-surface-soft` hover, keeping the approved dark rail pixel-identical. `.slide-head` drops its `linear-gradient(180deg, ...)` for flat `--surface`; that was the only gradient in the stylesheets. The inspector card no longer stretches: `align-self: start`, `height: auto`, `max-height: calc(100dvh - 2rem)`. At 1440x900 it measures 489px on a four-related slide and 417px on a three-related one (was 868px on every slide); the body scrolls only when the cap bites (at a 420px tall viewport it caps to 388px and scrolls), and below 1120px the existing rule lifts the cap with the body capped at 330px. Measured light contrast: body ink on page 13.75:1 (14.75 on surface), paragraph ink 7.37, muted 5.84 on surface and 5.12 on sunken, code text 10.00 on `--code-bg` and 9.41 on blocks that use sunken, accent 5.97, accent link 8.58, accent on soft 7.42, inverse on the primary button 8.58, warning ink 6.64 and deep 8.72 on `--warning-soft`, ink 6.46 on `--good-soft`, terminal ink 12.89, mark 9.34, syntax 5.43 to 7.20. A live scan of visible text on slides 0, 11, 24 and 29 found nothing below 4.5 except the faint ink-5 labels (nav numbers 3.90, phase labels 4.04, both improved and above 3:1). The square scrollbar corners at the top-right and bottom-right of the rail and deck cards were traced to the native scrollbar reserving a 12px gutter and painting a rect over the card radius; a dry run of `clip-path: inset(0 round var(--r-lg))` was tried and then dropped by the owner's ruling (it also clips the card's box-shadow), so the corner geometry is untouched and an overlay scrollbar is left for P5. Rejected: clipping the scroller to its radius, adding an inset scroll wrapper, changing the dark palette tokens, cutting the body ink or accent contrast.

**Curriculum audit (2026-12-17).** A read-only audit of the guide's accuracy, lesson map and
documentation, kept at `docs/research/curriculum-audit.md`. Batches A to E are applied: the
script runs as written, the local-track numbers and diffusion wording are corrected, the
lesson map and the claims on slides 25 and 29 are repaired, slide 14 is trimmed with bridges
added, and documentation and inspector data are aligned. Batch F is applied on a trial basis,
one commit per item: slide 11 memory mechanisms and the weights distinction, slide 23
conversation history versus persistent memory, slide 30 the skills subsection, slide 25 the
next-version box, the harness caveat on slides 3 and 29, and the three-example block on slide 2
cut with the agency spectrum moved to slide 3.

**One card primitive for the shell (B7, 2026-12-17).** `.side-nav`, `.deck-card`, `.inspector` and `.casebar` had each restated border, radius, fill and shadow, so a change to one did not reach the others. They now all carry `.card` (1px `--line`, `--r-lg`, `--surface`, `--shadow-card`) plus a modifier: `--scroll` gives the scrolling panes overflow and overscroll containment, and `--bar` gives the case bar the tighter `--r-md` radius and the glass fill. The mobile controls and mobile nav take the base class too. The inspector body remains the scroller inside the non-scrolling inspector card. Rejected: a separate component per pane, which would keep the properties copied.

**Overlay scrollbars reserve no width (B8, 2026-12-17).** The native scrollbar reserved a 12px column inside each shell scroller, leaving a gap in the card shadow and squaring the right corners where the bar painted a rectangle over the radius. `[data-scroller]` panes now hide the native scrollbar (`scrollbar-width: none` and `::-webkit-scrollbar { display: none }`) and `src/js/00-scroll.js` with `src/styles/08-scroll.css` draw one slim overlay thumb per scroller from `scrollTop`, `scrollHeight` and `clientHeight`. The thumb sits inside the card radius, appears on scroll, fades after a second idle, stays absent when the content fits, and lets pointer events through except on itself. Scrollers outside the shell (palette results, code and table wraps) keep the slim native bar. Measured at 1440x900 in both themes: `.deck-card` 854/852 and `.side-nav` 236/234 offsetWidth/clientWidth (the remaining 2px is the 1px border, not a scrollbar; each gained 10px of content), `.inspector-body` 284/284; `.rail-head` overflows by 0px at 1440, 1120, 900 and 760. Rejected: a fixed-width custom bar in a flex row (still reserves width), a framework or third-party scrollbar library.

## Typography

**Atkinson Hyperlegible Next is the body face, inlined as a data URI (C2, 2026-12-17).** The owner chose Atkinson Hyperlegible Next for body copy. One latin-subset variable woff2 (weight axis 200 to 800, 33,996 bytes, SIL Open Font License 1.1, Braille Institute, via Google Fonts; upstream `https://github.com/googlefonts/atkinson-hyperlegible-next`) lives at `src/assets/fonts/atkinson-hyperlegible-next-latin.woff2`, with the upstream licence beside it in `src/assets/fonts/OFL.txt`; a comment at the top of `src/index.html` carries the notice into the built file. `tools/build.py` rewrites `url("assets/...woff2")` to a base64 `data:font/woff2` URI the same way it inlines images, so `@font-face` in `src/styles/01-tokens.css` declares family "Atkinson Hyperlegible Next", style normal, weight 200 800, `font-display: swap`, and the built page makes no font request. Cost: the single file grows from 459,800 to 506,115 characters (466,308 to 512,642 bytes; +46,315 characters, +46,334 bytes). Why Atkinson over IBM Plex Sans: it was drawn for legibility by the Braille Institute, with disambiguated I, l and 1 and O and 0, and one 34 KB variable file covers the whole 450 to 800 weight range the stylesheet uses, where Plex Sans is a larger general-purpose UI face not designed for low-vision reading. Weights 820 and 840 sit above the axis maximum and clamp to 800; rendering the same string at 800, 820 and 840 in the browser gives pixel-identical output, so the clamp is silent and no synthetic bold appears, and the weight values were left unchanged. `--mono` is unchanged (system stack: Consolas on Windows, SF Mono on macOS, keeping the slashed zero the owner asked for in code). Rejected: a web font for code (Consolas already has the slashed zero and costs no bytes); a CDN or separate font file (the page is sent as one file); keeping Inter (never shipped, so it fell back to the system UI face and varied by OS); IBM Plex Sans (heavier, not legibility-first); shipping the woff2 without the licence notice.

## Structure (slide manifest)

**One manifest defines slide order; numbers are derived (2026-12-17).** `src/content/slides.json`
declares the four tracks in reading order, the groups inside each track, the slide keys in
order inside each group, and the source html file per track. Each `<article>` carries
`data-key` and no number; `tools/build.py` flattens the manifest, assigns `data-slide` (the
zero-based index in manifest order) and `data-track` (the track id), and emits the articles in
manifest order. Cross-references are written as keys and resolved by the build: `{{slide:key}}`
becomes `slide 24`, `{{Slide:key}}` becomes `Slide 24`, `{{num:key}}` becomes `24` (inside a
JS string, `"{{num:key}}"` becomes the bare number), and `{{pad:key}}` becomes a two-digit
label. This covers prose, `data-go`, `#slide-N` anchors, `DECK_SLIDES` keys, `related` slide
refs, `map.graph.js` `node.slide`, `tracks.js` phase `go` / `phaseForSlide` / `DECK_NAV`
items. The runtime shape is unchanged and no JS logic moves. The build fails with a non-zero
exit when a manifest key has no article, an article has no key, a key repeats, or a data file
names an unknown key. Reason: adding or moving a slide used to mean editing 41 attributes,
the phase bars, the inspector data, the graph, the map and prose references by hand. Rejected:
resolving references at runtime (would change the data shape and require JS changes), or
renumbering with a script that still leaves numeric literals in the source.

## Context inputs (build track)

**Two slides at the end of the Build track: where text inputs go, and how the context grows
(2026-12-17).** The owner asked for the skill material on the protocol slide to be placed
inside the program: prompts, a project file such as `CLAUDE.md` or `AGENTS.md`, a `SKILL.md`
skill, an agent or subagent definition, a memory note and retrieved documents all arrive as
text in the message list before `ask_model(MESSAGES)`. Slide `where-text-goes` shows the bare
script with each input appended, and a table of where each one lands (system message, an early
user turn, the system message of a subagent's own list). Slide `context-grows` shows the list
lengthening from 1 message at turn 0 to 9 at turn 4, then names what real harnesses add on top
(retrieval, loading a skill when needed, summarising or compacting old turns, dropping what no
longer matters) as the place where products differ, and states that this guide teaches the bare
loop so those choices stay visible. Numbering came from the manifest: the two keys are added to
the end of the Build track's `Beyond the loop` group in `src/content/slides.json`, so Build is
15 to 32, Run locally 33 to 41 and the map 42, and every `{{slide:...}}` reference resolves
itself. Rejected: a new JS mechanism for context assembly (the existing message list is the
point), folding the material into the protocol slide (it would carry two ideas), and showing a
compaction loop (it is a product choice, not the bare loop). Also updated: `tracks.js` nav
items and `phaseForSlide` entries for both keys, the "sixteen slides" counts on the nav note,
the Build case bar and the map index (now eighteen), and the two concept links on the map.

## Copy pass from the newcomer and prose audits

**P1 and P2 findings applied; P0s were already fixed or handled separately.** Reason: the
newcomer audit's remaining items were plain-clause glosses at first use, author-voice leaks
and stale inspector links; the prose pass trimmed self-restating tails and repeated maxims.
Applied: definitions for context, token, inference, MCP, orchestrator and subagent; real
script line references on the for-loop and parsing slides; the "three checks" card now names
the one check that slide performs; "Case study", "Why this guide exists" and "build/local
models track" replaced by "the running example", "The problem we're solving" and the section
names; stale Related entries removed or retargeted. The slide 11 Related entry "Context
window" now points to `context-grows` rather than the old slide 23 (`tool-result`): the
tool-result callout no longer carries the context-window sentence, and `context-grows` is the
slide that covers it. Slide 31 drops its repeated model/harness/agent cards and points back
to slide 00. Slide 39 drops the repeated "Neither is automatically right" and the closing map
line so the callout is the single close. Rejected: editing the slide 03 restructure (it is
tracked separately) and adding a new term callout.

## Dynamic counts

**Counts live in one file and the build spells them out (2026-12-17).** `src/content/counts.json`
holds the running example's own numbers (`files` 12, `likely-moves` 9, `left-for-review` 3) and
the illustrative `messages` count (9). The build derives track slide counts and the total from
`src/content/slides.json`, and derives `script-lines` (41), `loop-lines` (12) and
`safeguard-layers` (6) by counting the markup on their slides. Prose uses `{{word:name}}`
(`twelve`), `{{Word:name}}` at sentence start (`Twelve`), `{{num:name}}` (`12`),
`{{word:track:<id>}}` (`eighteen`) and `{{word:slides}}` (`43`); `tools/build.py` converts the
number to English words and fails the build on an unknown name. Reason: hand-typed number words
go stale when the case data or manifest changes, and the owner wants the English flavour kept.
Rejected: typing digits only (loses the English flavour), a client-side JS formatter (prose must
be right in the static file and in search indexes), and spelling counts in CSS or data
attributes. Left as typed prose: numbers that describe code structure or rhetoric rather than a
tracked collection (for example "three functions", "three parts", "five steps", "three lines").

## NieR card language

**One hard-offset elevation ladder and YoRHa-style structure across the shell (2026-12-17).** The owner noticed only the casebar carried the hard 3px shadow while the rail, deck and inspector used the soft `--shadow-card`. Consultation of the references (levise YoRHa CodePen, dsh-yorha-ui, the Obsidian NieR theme) gave one elevation ladder, tokenised in 01-tokens.css under the `--t-*` blocks: tier 1 `--shadow-hard` (3px 3px 0 at `--hard-ink`, light warm ink .55, dark neon green .30) on every `.card` resting on the page, plus the resting nav controls; tier 2 `--shadow-nested` (2px 2px 0 at `--hard-ink-soft`, .30 light / .18 dark) on blocks inside a card (`.box--md`, criterion, step row, panel card, state item, callout, table, diagram, branch, concept panel, palette row); tier 3 the existing press/down steps on buttons. The soft ladder survives only on true overlays: `.cmdk` and `.code-toast` layer `--shadow-card` under `--shadow-pop`. Structure: the 50px geometric bar pattern (`--rule-bars`: 10px bar, two 4px sub-bars) replaces the old dashed strip as a double rule under the slide head (bar band plus hairline) and as the h2 section divider; dashed 40px grid (`--grid-line`) behind the scanline on the page; L-shaped registration ticks (`--reg-mark`) at the four card corners as background layers (pinned when a card scrolls; the nav-controls band carries the deck's lower pair); a 3px `--ornament` left rule on step rows; uppercase tracked micro-labels with a 1px `--shadow-label` offset; a short accent underline under the sentence-case h1 (the pen's uppercase h1 was rejected for long article titles) and no body text-shadow. Markers: amber `--marker` / `--marker-ink` (light #a2711e / #8a5c10, 5.6:1 on surface; dark #ffa726 / #ffb74d, 10.9:1) on the current phase bar, its label and a 6px square, and a 7px square at the top-right of warning callouts and the roadblock detail box. The active nav item is reverse video (accent-dark slab, inverse ink 8.6:1 light / 14.8:1 dark, muted inverse 6.3:1 / 12.1:1), which also lifts the old light-theme accent-muted-on-select description from 4.48:1 to 6.32:1. Every new value is a `--t-*` token in all three theme blocks; no raw colour appears outside them. Rejected: soft shadows on cards, the pen's uppercase h1 and heavy display text-shadow, text-shadow on body copy, a full-width rule under every h2, 100% YoRHa terminal chrome that would fight the paper palette and the reading task.

## Round 2

**Nine new slides, three new groups, and a capstone (2026-12-17).** The curriculum round 2 review added nine slides and extended two. Understand gained `capabilities` (after `context`), a new "Routing and economics" group (`model-routing`, `subscription-economics`) after `delegation`, and `convenience-cost` before `starting-point`; `providers` and `delegation` were extended. Build gained `instructions-to-software` inside "Beyond the loop" and a new "Git and parallel work" group (`version-control`, `version-control-storage`, `worktrees`). The map track gained a "Capstone" group with `combined-demo` before "Closing" (`whole-map`): one repeated task in eight moves (a prose instruction, the deterministic steps, a script, a skill, a subagent, a worktree, review and integration, git history), closing on six questions from the reader's side. Result: 52 slides, Understand 00 to 18, Build 19 to 40, Run locally 41 to 49, The whole map 50 to 51. Rejected: a fifth track; merging `version-control-storage` into `version-control` (kept, because large-file storage is a distinct limitation).

**Numbers still come from the manifest, and deep links shift when a slide is inserted (2026-12-17).** Every new slide is inserted through `src/content/slides.json`; the build assigned the numbers and resolved the new `{{slide:...}}` and `{{num:...}}` references, so no source file names a number by hand. Because numbers are absolute across tracks, inserting a slide moves every later slide up by one: `#slide-N` deep links, saved history entries and a slide number written in old notes point one place further after the insertion. Keys stay stable; references written as `{{slide:key}}` / `{{num:key}}` follow the new numbering. The map index in `map.html` is hand-kept, so a manifest change also needs its buttons and group headings edited to match; `STATE.md` now states this instead of claiming the index is generated from `DECK_NAV`. `map.graph.js` was left at twelve nodes: the 4x3 grid has no free cell for git/worktrees or routing/economics, and adding nodes would need a re-layout. `tracks.js` gained a CAPSTONE phase and `phaseForSlide` entry for the map track, and `map.data.js` gained state, related and roadblock data for `combined-demo`.
## Square corners and state hierarchy

**Square the radius ladder for the YoRHa ticks, split hover from selection, and unclip the article shadow (2026-12-17).** Owner feedback: the L-shaped registration ticks are right angles but sat against 12/16px radii so neither read, the YoRHa reference has no border-radius anywhere; the palette and nav hover used the select green, so a hovered row read as a second selection; and `.deck-column { overflow: hidden }` clipped the article card's hard shadow on the right and bottom. Radius ladder collapsed: `--r-lg`, `--r-md`, `--r-sm` are 0 (cards, boxes, panels, callouts, buttons, nav items, controls, tables, concept panels, code blocks, runbox, terminal, palette, inspector cards, diagram boxes and nested boxes), `--r-xs` is 2px for kbd, inline code and chips, `--r-pill` stays only for round or bar-shaped parts (scrollbar thumb, the 3px nav indicator bar, the phase and title bars). The `.card` registration ticks moved from the 7px inset to `left/right/top/bottom` so each 10px L sits flush against the inner edge of the 1px border, and the `.nav-controls` band's lower tick pair moved from a 6px inset to the same flush corners. State tokens: `--t-select-hover` is removed; the new `--t-hover` is a neutral tan in light (`#eae2cf`) and a neutral blue-grey in dark (`#1c2b3d`), used by every hover wipe and by the slide 15 code preview, with `--line-strong` as the hover border. Selected stays `--select` plus `--select-line` (green) or the reverse-video nav slab. `--t-nav-tint` was lightened to `#f6f1e5` light and `#101924` dark so the open group is a faint ground and the active slab is the only strong block. `.deck-column` is now `overflow: visible`; the deck card remains the only scroller and still clips its own content (`overflow-x: hidden`), so no horizontal scroll appears at 1440 or 420. Measured contrast: light hover accent-dark on hover 6.88:1, ink-1 11.82, ink-4 4.68, active label 8.58, active number 6.32; dark hover accent-dark on hover 11.30:1, ink-1 12.67, ink-4 5.18, active label 14.77, active number 12.11; selected row ink-2 on select 8.99 light / 8.91 dark. Verified in the browser at 1440 in both themes: computed border-radius 0px on deck-card, box, nav-item, control, cmdk-hit, inspector, casebar, callout, code, diagram-box, table-wrap, concept-panel, terminal, runbox and cmdk; 2px on kbd; documentElement and deck scrollWidth equal clientWidth at 1440 and 420; reduced motion `getAnimations().length` is 0. Rejected: keeping a small radius on cards, confining the nav tint to the group header instead of lightening it, changing the shadow ladder values, or giving the deck card negative margins.

## Syntax and prose colour

**Theme-aware syntax palette, a highlighted intro preview, and measured prose colour (2026-12-17).** Syntax tokens in 01-tokens.css now carry a per-theme palette in all three blocks: dark follows the Ghost in the Shell theme (keyword and constant #ff0066, string #00ff9f, number #ffa726, call #00d4aa, comment #6b8e9e; the theme's #4a5f6d comment fails at 2.9:1 and magenta #ab47bc is never text), light takes complements to the ink-teal accent on warm paper (keyword and constant #b02a4a, string #4a6b2a, number #9a4e22, call #1e5870, comment #6b624c). New `--t-tok-const` and `--t-tok-com` tokens cover every class the highlighter emits so each `.tok-*` rule reads its own semantic token. A new `--t-code-focus` token replaces `--select` as the focused code-line ground (light unchanged at #dfeae2, dark a deep teal #031a13 instead of #083e30) so keyword pink holds 4.69:1 and comments 5.16:1 on focused lines; a full-width focused loop had dropped keyword contrast to 3.12:1 on the callout green. 04-code.js also highlights any `data-lang="python"` element and `.iface-code` on the same escape-then-span path; the intro script preview in atlas.html gained `data-lang="python"` while the pseudo-code codeboxes stay plain. Prose takes colour from existing markup with no new wrappers: inline code chips are accent ink on `--t-chip-bg`, `b`/`strong` use `--t-strong` (crimson light, neon accent dark because keyword pink is 3.12:1 on the dark callout ground), `h3` and `.tag` are accent-dark, `th` is marker-ink, list markers are accent, and diagram labels stay ink-1. One editorial span, `.kw`, is accent ink with a 2px amber marker underline and is applied to eleven first occurrences on their defining slides: session, model, harness, tools, context, skills, subagent, routing, script, worktree, commit. Measured contrast (light / dark, worst and best applicable grounds): keyword 5.19-6.20 / 4.69-5.11; string 4.96-5.52 / 13.61-14.85; number 4.88-5.43 / 9.31-10.15; call 6.33-7.05 / 9.47-10.33; comment on code grounds 4.89-5.44 / 5.16-5.63; inline code 7.28 / 12.51; strong 5.19-6.20 / 9.07-14.24; h3 and .kw 7.18-8.58 / 9.48-14.89; th 5.42 / 10.14; list marker 5.97 / 14.24. Rejected: adding type, property and punctuation tokens the highlighter never emits; a filled pill for `.kw`; colouring diagram labels; marking context window or checkpoint, neither of which has a defining slide in Understand or the capstone.

