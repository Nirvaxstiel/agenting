# Density audit: the long slides at phone width

Read-only audit of the 17 slides the owner named or the 390x844 measurement put at the top. No content file was edited; this memo is the only file added.

## Method

Heights are the owner's recording figures, spot-checked by re-measuring every slide in `dist/agenting.html` in Chrome at 390x844, DPR 1, one slide active at a time (`article.getBoundingClientRect().height`). 13 of the 14 recorded figures reproduce to the pixel. `intro` measures 4479 px here against the recorded 4553 px; the rest of the build matches, so the table keeps the recorded number and the intro section notes the difference. `first-run-settings`, `capabilities` and `context` had no recorded height and are measured here.

The second figure in the owner's list (`...w`) did not reproduce: at 390 px every article is 336 px wide (the text measure) with no horizontal overflow, and the widest inner block is a scrollable code or table block (or the 960 px SVG concept map on whole-map). It is not used below.

Words are the visible text of the slide in its default state, counted in the browser: `<pre>`, `<code>` and `.code-text` (the code characters) excluded, notes printed beside code lines included, only the active entry of a tabbed widget counted, and the build-inserted slide index on `whole-map` included because a reader sees it. The counts include table cells, card text, link labels and button labels. Every percentage below is against these totals.

Block heights are the direct children of the article at 390 px, so they add up to slightly less than the article height once margins collapse.

Verdicts, applied strictly:

- **STRUCTURE**: one named block is prose or unlabelled steps that an existing unit in the deck already fits, and the change is worth making.
- **TRIM**: the lever is wording. Sentences restate a neighbouring block, or are a note about the guide rather than about the subject. Up to three are quoted per slide, with the share of the slide's words they are.
- **LEAVE**: the length is inherent (code walkthrough, deliberate table, card grid, an index). Forcing it into boxes would cost more than it gains.

EDITORIAL.md rules 2 and 8 require the qualifiers ("not a ranking", "as of December 2026", "vendor documentation is a first-party claim"). None of the quotes below is a hedge; each is a sentence that says again what an adjacent block already said.

## Height table

| # | slide | track | height (px) | words | tallest single block | verdict |
|---|---|---|---|---|---|---|
| 1 | first-run-install | Understand · First run | 4891 | 759 | install steps `.guides`, 1634 px | STRUCTURE |
| 2 | whole-map | The whole map | 4839 | 696 | 59-slide index, ~2214 px | LEAVE |
| 3 | intro | Understand · Start here | 4553 | 804 | `.iface-grid`, 7 cards, 1015 px | TRIM |
| 4 | delegation | Understand · Go further | 3964 | 704 | tabbed school entries, 1243 px | LEAVE |
| 5 | whole-program | Build | 3890 | 540 (181 beside code) | annotated script, 1790 px | LEAVE |
| 6 | size | Run locally | 3662 | 672 | 3-row table, 723 px | STRUCTURE |
| 7 | run-local | Run locally | 3379 | 644 | 6-row table, 759 px | STRUCTURE |
| 8 | tool-basics | Build | 3054 | 516 | 4-row table, 529 px (and a 360 px callout) | TRIM |
| 9 | folder-loop | Build | 2958 | 414 (29 beside code) | three-col of 6 mini-cards, 1157 px | LEAVE |
| 10 | where-text-goes | Build | 2931 | 550 (73 beside code) | 6-row table, 794 px | TRIM |
| 11 | call | Build | 2861 | 527 (93 beside code) | annotated request, 796 px | LEAVE |
| 12 | loop | Build | 2769 | 389 (60 beside code) | 5-row table, 853 px | LEAVE |
| 13 | mock-tool | Build | 2753 | 481 (194 beside code) | real `move_file`, 1010 px | LEAVE |
| 14 | data-edges | Build | 2672 | 436 | 4-card grid, 651 px | LEAVE |
| 15 | first-run-settings | Understand · First run | 2621* | 474 (286 in the widget) | JS switch widget, 1898 px | TRIM |
| 16 | capabilities | Understand · Go further | 2420* | 337 | 5-row table, 640 px | LEAVE |
| 17 | context | Understand · Go further | 2402* | 528 | 2-card grid 350 px, 6-item list 345 px | TRIM |

\* measured here; no recorded figure.

Count: **3 STRUCTURE, 5 TRIM, 9 LEAVE.**

## Three findings that apply to every slide below

1. **Card grids do not save height on a phone.** Below 760 px the CSS sets `.two-col`, `.three-col`, `.branch-grid`, `.switch-cols` and `.school-fields` to one column, and the diagrams to a single column of boxes with the arrows turned down. A `three-col` of six mini-cards is 1157 px (folder-loop); a three-card `three-col` is 554 px on both mock-tool and capabilities. A restructure into cards pays only where the content is a procedure (`steps`) or a set of terms to scan, never where the goal is fewer pixels.
2. **Tables are already at their compact form.** Nine of the 17 carry a `table-wrap`, and on six of them the table is the tallest block. Nothing special is done to a generic table at 390 px: first-run-install's 5x3 table is laid out at 367 px wide (columns of 114, 125 and 128 px), each row 183 px tall, 1088 px in total. The one table with a mobile treatment, delegation's `.school-table`, stacks into cards with `data-label` headers and measures 1110 px for 5 rows, so it buys labels, not height. There is no cheap phone fix for a 3-column table; the only levers are fewer columns or fewer rows.
3. **Every block above is one of two shapes.** Text that is already segmented (callouts, mini-cards, code lines with notes, step rows, card grids) or text that is a run of paragraphs. The LEAVE sections are the first shape; the STRUCTURE sections are the second.

## What I would act on first

1. **first-run-install**: tallest slide; one section (follow along) becomes two step rows, plus 41 words of restatement to cut.
2. **run-local**: the cleanest structural win; a 127-word mini-card that is already three steps, at the same height.
3. **tool-basics**: a 360 px callout whose own last sentence says nothing in this guide needs it.
4. **size**: the purest run of prose in the list (672 words in eight paragraphs, no diagram, no code) and one block that is a three-part recipe. Note it buys scanning and costs about 270 px.
5. **intro**: the largest word count (804) and three blocks that repeat a neighbour.

---

# STRUCTURE

## 1. first-run-install

`src/content/atlas.html` line 118 · Understand, First run · **4891 px, 759 words**

- **What the length is.** A tutorial with two heavy components at the bottom: the OpenCode install entry (4 step rows, a "Look for" line, a caveat callout, a source line; 1634 px, 246 words) and a 5-row, 3-column comparison table (1088 px, 105 words). Above them: a 4-box ask/act/check diagram (419 px, 28 words), four callouts of 22 to 28 words (102 to 124 px each), two muted small notes and eight loose paragraphs of 5 to 48 words.
- **Longest single block.** `.guides` install steps, 1634 px, 246 words (OpenCode tab; the registry holds four more entries behind the tabs, plus an `All` tab). Longest paragraph: 48 words, 135 px, the "names below" caveat above the table.
- **Units already in use.** `diagram cols-4`, `table-wrap`, `callout` x4 (one warning, one good), `steps` + `step-row` x4 + `step-no` + `step-cmd`, `muted small`.
- **Verdict: STRUCTURE.** The four blocks under "If you want to follow along" are two imperative instructions spread over three paragraphs and a callout (305 px, 96 words), and they become two `step-row`s with the existing warning callout kept below them, matching the install steps that follow them.
- **The one line.** Block: "The route follows one folder...", "The twelve example files...", the `callout warning`, "Name it something obvious..." -> unit: `<div class="steps">` with two `<div class="step-row box box--md">` (1 "Make a copy of a folder you can lose"; 2 "Name it the copy"), the same wrapper the settings slide's fallback uses.
- **Cost.** About the same height: the two step rows carry a number and an `h3` in place of two loose paragraphs (roughly +40 px).
- **Also worth cutting** (TRIM-sized, 41 words, 5% of the slide):
  - "The guide has no benchmarks of its own, so it names kinds and leaves the comparison to your task." (19 w; the two sentences before it already say it is not a ranking)
  - "The table below compares the options." (6 w; the `h2` above says "Which AI app?")
  - "Check each project's official documentation, supported authentication methods, permissions, and data policies before connecting sensitive work." (16 w; the slide ends on a "check the docs" callout already)
  - Not quoted but worth a look: "Installing one is the only setup step this run asks..." (28 w) repeats the slide subtitle ("The first run needs one AI app, one copy of a folder you can lose, and a window that shows both").
- **What I would not touch.** The table and the install entry are the two things a beginner comes for; neither converts to anything shorter at 390 px (finding 2).

## 2. run-local

`src/content/local.html` line 224 · Run locally, Modalities and trade-offs · **3379 px, 644 words**

- **What the length is.** A comparison in stages: an 81-word paragraph on renting (225 px), a two-card `two-col` pair of 93 words (485 px), a 69-word paragraph (180 px), a 6-row "Question / Rented / Local" table (759 px, 74 w), a 4-item `criteria` list (308 px), then a 127-word `mini-card` (562 px), 67 words of prose (180 px) and a 28-word callout.
- **Longest single block.** The 6-row table, 759 px (74 words). Second: the "A smallest first run" mini-card, 562 px, 127 words in three paragraphs.
- **Units already in use.** `two-col` with 2 mini-cards, `table-wrap`, `criteria` (4), 1 `mini-card` with `tag` + `h3` + three `<p>`, `callout good`.
- **Verdict: STRUCTURE.** The "A smallest first run" mini-card is 127 words holding three paragraphs that already open with imperatives ("Choose a runtime." / "Download a small quantized model." / "Run offline and measure."), and it becomes three `step-row`s at the same height instead of one box of prose.
- **The one line.** Block: the `div.mini-card` under "A smallest first run" -> unit: `<div class="steps">` with three `step-row box box--md`, the first sentence of each paragraph as its `h3` and the rest as its `<p>`.
- **Cost.** Height is neutral: three step rows with a heading come to about the 562 px the card takes today.
- **Why it pays.** The `criteria` list directly above is numbered 1 to 4, and the third step already points back at it ("Those two numbers are what the criteria on this slide ask you to judge"). Steps make that adjacency visible.
- **Note.** The `two-col` ("YOU GAIN / YOU TAKE ON") and the table below it overlap on cost, data, updates and model ceiling. I would not cut the table: it adds cost shape and ceiling, and it is the only side-by-side view.

## 3. size

`src/content/local.html` line 105 · Run locally, What a model is made of · **3662 px, 672 words**

- **What the length is.** Seven prose paragraphs of 25 to 72 words (203, 180, 203, 158, 113, 113 and 90 px tall), three `h2` sections, one 3-row table (723 px, 69 w), a `three-col` of three short cards (396 px, 25 w), a `two-col` of two (395 px, 66 w), a warning callout and a 4-item `criteria` list. No diagram, no code, no steps.
- **Longest single block.** The 3-row table, 723 px (69 words). Longest prose block: the paragraph under "Estimating memory before downloading", 72 words, 203 px; a second paragraph ("Unified memory") also measures 203 px at 70 words.
- **Units already in use.** `table-wrap`, `three-col` (CAPACITY / BANDWIDTH / VENDOR LIMIT), `two-col` (FITS / DOES NOT FIT), `criteria` (4), `callout warning`, `muted small`.
- **Verdict: STRUCTURE.** The paragraph under "Estimating memory before downloading" is a three-part addition written as prose ("Start with... Add... Add..."), and it becomes three `step-row`s naming the three terms the table below then uses.
- **The one line.** Block: the 72-word "Start with bytes per parameter..." paragraph -> unit: `<div class="steps">` with three `step-row`s (1 Weights: bytes per parameter times the parameter count; 2 Context state: working memory for the prompt and every token generated so far; 3 Runtime margin), keeping the closing sentence ("If you know those three figures...") as a line under it.
- **Cost, stated plainly.** Three step rows are about 470 px against the paragraph's 203 px, so this buys scanning, not height (roughly +270 px on a 3662 px slide). If height is the only metric, do the cut below instead and leave the paragraph.
- **Alternate.** The "Unified memory" paragraph (70 words, 203 px) is a definition plus three vendor examples (Apple silicon, Ryzen AI Max, NVIDIA GB10) and could as easily be a `three-col` of three mini-cards, the same idiom as this slide's own `three-col` two blocks later, at the same cost.
- **Also worth cutting** (25 of the slide's words, 4%): "A smaller model that fits comfortably can answer faster and more predictably than a larger one that is constantly moving data to and from disk." The lead already says a model that fits "usually answers faster than one that does not", the 37-word paragraph above already says reading from a drive is an order of magnitude slower, and the `DOES NOT FIT` card says it a third time. The second sentence of that paragraph ("Quality and speed are two separate questions...") is the new part and can stay as the closer.

---

# TRIM

## 4. tool-basics

`src/content/build.html` line 429 · Build, Beyond the loop · **3054 px, 516 words**

- **What the length is.** A terminal transcript (224 px), a 4x4 commands table (529 px, 44 w), four callouts (360, 280, 147, 147 px) and two `two-col` pairs of mini-cards (395, 350 px), with two plain paragraphs of 50 and 33 words.
- **Longest single block.** The 4x4 table, 529 px (44 words). Longest text blocks: the two 75- and 77-word callouts (360 px for "Both vocabularies on one machine", 280 px for "Why a model ends up at the command line").
- **Units already in use.** `terminal`, `table-wrap`, `callout` x4 (one warning, one good), `two-col` x2 with 4 `mini-card`s, inline code chips.
- **Verdict: TRIM.** The "Both vocabularies on one machine" callout is a tangent that admits it ("nothing in this guide needs it"), 75 words and 360 px, and the system-command list in the warning callout near the end repeats the two command columns of the table above it.
- **Quotes to cut** (94 words as quoted, 86 of them prose: 17% of the slide, about 420 px):
  - The whole callout: "Both vocabularies on one machine / If you would rather use the Unix names on Windows, Microsoft ships them. Coreutils for Windows is a preview package, installed with `winget install Microsoft.Coreutils`, that adds `ls`, `cat`, `grep`, `find` and the rest to PowerShell. Some names collide with PowerShell's own aliases, so which one runs depends on your shell and your PATH. The project documents the conflicts. It is a convenience, not a requirement, and nothing in this guide needs it. Coreutils for Windows overview." (83 w)
  - "On Windows the classic shells use `dir`, `copy`, `move` and `mkdir`." (11 w; the table's Windows column already lists exactly these four. Keep the warning's remaining "In PowerShell, `ls` works as an alias" and the "is not found" cause)
- **Why it is safe.** Coreutils is a second operating-system vocabulary for a slide whose point is that the command line is the same four operations you click. Removing it takes nothing from the model/command-line argument, which the next callout carries.

## 5. intro

`src/content/atlas.html` line 1 · Understand, Start here · **4553 px (4479 px re-measured), 804 words**

- **What the length is.** Nineteen blocks doing seven jobs: the lead (51 w, 224 px), the "what is an agent" definition callout (83 w, 360 px), an app-vs-harness `two-col` (67 w, 395 px), the route card with 6 route rows (71 w, 595 px), a 4-track table (27 w, 278 px), six loose paragraphs of 23 to 42 words, two more callouts, the 7-card `.iface-grid` with screenshots and one code fragment (168 words, 1015 px), and a 4-item `criteria` list (49 w, 308 px).
- **Longest single block.** `.iface-grid`, 1015 px (168 words across 7 cards). Longest paragraph: the lead, 51 words, 224 px. Longest callout: the definition, 83 words, 360 px.
- **Units already in use.** `callout` x3, `two-col` with 2 mini-cards, `route-card`, `table-wrap`, `iface-grid` (7 `.iface` cards), `criteria` (4), `caption`.
- **Verdict: TRIM.** Three blocks restate a neighbour: the "Why the entry point is confusing" callout repeats the lead's first two sentences, the middle sentence of the "loop of ask, act and check" paragraph repeats the definition callout directly above it, and the "How this guide uses these words" paragraph is about the guide rather than about agents.
- **Quotes to cut** (83 words, 10%):
  - "Why the entry point is confusing / You may already pay for an AI service, or have seen impressive work from a model while your own results were inconsistent. This guide separates those moving parts." (34 w; the lead opens "You want to try AI agents, but the entry point is confusing", then lists the moving parts)
  - "The app asks the model what to do next, acts on the answer, checks the result, and repeats until the work is done." (23 w; the definition callout above says "uses a model to help choose what to do, uses tools to act..., observes the results, and decides what to do next. It continues until the task is complete...". The paragraph's own first and last sentences, "The loop of ask, act and check makes the system an agent" and "The window is only where you talk", are the part that adds something)
  - "How this guide uses these words: these definitions apply throughout; where a term is disputed, this guide describes the responsibility rather than arguing over the label." (26 w; a method note, not a fact about agents)
- **One thing I would not cut.** "If you already read code, Build opens with the loop itself" (23 w, 68 px) is a signpost to a second audience.
- **Why the rest is not STRUCTURE.** The slide already uses seven different units. Its tallest block is a card grid; the route card and the track table are the two orientations a first-time reader needs. The length is seven jobs on one slide, which is a content decision, not a layout one.

## 6. where-text-goes

`src/content/build.html` line 570 · Build, Beyond the loop · **2931 px, 550 words**

- **What the length is.** A six-`append` code block (534 px, 73 words of notes), a 6-row "Kind of input / Where it lands / Who writes it" table (794 px, 100 w), four callouts (169, 124, 214, 79 px), and three paragraphs about skills (36, 57 and 46 words) with a 6-word link line between them, before a 26-word paragraph about project files.
- **Longest single block.** The 6-row table, 794 px (100 words). Second: the code block, 534 px; longest paragraph 57 words (180 px).
- **Units already in use.** code block with per-line notes, `table-wrap`, `callout` x4 (two warning, two good).
- **Verdict: TRIM.** The second security warning repeats the first one's opening ("Instructions you did not write are still untrusted input" / "Instructions you did not write are still input text"), and the "convention, not a universal standard" sentence is restated two blocks later.
- **Quotes to cut** (63 words, 11%):
  - "Instructions you did not write are still input text. A file from a project, a skill installed from a repository, a search result and a tool listing all sit in the same list as your own words." (37 w; the earlier warning already says "Instructions you did not write are still untrusted input". Keep the callout's remaining sentence, "The roles label who wrote a message; they do not make its text trusted", which is the new point)
  - "The format is also a convention, not a universal standard: products name and arrange these things differently, using words such as plugins, commands or custom instructions." (26 w; two blocks later: "Products name and arrange these differently. The list keeps the same shape.")
- **What I would not cut.** "A skill is not a smaller agent. It carries task knowledge; the agent is the system that pursues the objective." (17 w) is the distinction the heading promises. The table and the code block are the two things the slide is for.

## 7. first-run-settings

`src/content/atlas.html` line 216 · Understand, First run · **2621 px, 474 words**

- **What the length is.** Two sentences of lead (31 w, 140 px), a 63-word paragraph (180 px), the JS switch widget (1898 px, 286 visible words), an "Expected result" callout with a 4-item list (48 w, 226 px) and a 46-word closer (113 px). The widget is 74% of the slide.
- **Longest single block.** The switch widget, 1898 px: tabs for OpenCode, Claude Code, GitHub Copilot, OpenAI Codex and Hermes Agent plus `All`; the OpenCode entry is 4 switch rows, each with an "In the app" and an "On the command line" cell and a per-row "Where this comes from: Docs" link.
- **Units already in use.** chooser tabs, `switch-row` with two `switch-cell`s and command strips, `steps` fallback (4 step rows in the markup, replaced by the widget when JS runs), `callout good` with `plain-list`.
- **Verdict: TRIM.** The 63-word paragraph above the widget states the OpenCode scope twice: one sentence is the widget's own scope line verbatim, and another describes the Docs link every row already carries.
- **Quotes to cut** (36 words, 8% of the slide):
  - "The OpenCode desktop app's own labels are not documented: its docs cover the terminal, the config files and the Console Policies page." (22 w; the widget prints "The docs cover the terminal, the config files and the Console Policies page; desktop app labels are not documented" in its own header)
  - "The docs link under each box is the authority when a label has moved." (14 w; every row ends with "Where this comes from: Docs")
- **What I would not cut.** "Pick your harness, or choose All to compare." is the only instruction for the widget. The widget itself is the slide's content: four settings, two routes, five harnesses, tabbed one harness at a time, so the 1898 px is the default view, not the `All` view.
- **Note on the fallback.** The four generic step rows in the markup are what a reader sees without JavaScript. They are not visible on the built page (`DeckChooser` calls `mount.replaceChildren`, `src/js/11-chooser.js` line 141), so they cost nothing at 390 px and are not a duplication.

## 8. context

`src/content/atlas.html` line 390 · Understand, Go further · **2402 px, 528 words**

- **What the length is.** Three `h2` sections of prose: a 50-word lead (224 px), a two-card `two-col` (40 w, 350 px), a 6-item `plain-list` of memory mechanisms (94 w, 345 px), paragraphs of 38, 46, 59 and 26 words, three callouts (169, 169, 147 px) and a 25-word closer. No diagram, no code, no table.
- **Longest single block.** The `two-col` (CONTEXT / MEMORY), 350 px (40 w), then the 6-item list, 345 px (94 w); longest paragraph 59 words (158 px).
- **Units already in use.** `two-col` with 2 mini-cards, `plain-list` (6), `callout` x3 (one warning).
- **Verdict: TRIM.** The 40-word "Months later" callout is an illustration of the 43-word "Persistence is not truth" callout immediately above it, and it is the only block on the slide that repeats a neighbour.
- **Quote to cut** (40 words, 8%):
  - "Months later: an agent that organized a project months ago only remembers what was persisted and retrieved. Those decisions are in the request only if something wrote them down and something fetched them back. Nothing in the model carries them." (the callout above already says "Retrieval is a guess about relevance, so the model receives what was kept and retrieved, not a record of what happened")
- **Why the rest is not STRUCTURE.** The blocks are already varied for the slide's size: a two-card pair, a six-item list, three callouts. The 6-item list is 94 words in 345 px, which is compact; turning it into cards would roughly double it (finding 1). The retrieval section (two paragraphs, 72 words) is an explanation, not a list of parallel terms.
- **Note.** The owner named this slide. At 2402 px it is 17th of the 17, and 528 words; the height is proportionate to the words, with no block over 350 px. The only fat is the duplicate callout.

---

# LEAVE

## 9. whole-map

`src/content/map.html` line 24 · The whole map · **4839 px, 696 words**

- **What the length is.** The concept map panel (539 px, 54 w: SVG, detail area, legend), then the same map as a list grouped by track (the `<!--@index-->` expansion): 4 track headings, 12 group labels and 12 groups of `concept-link` buttons covering all 59 slides, about 2214 px and 295 words; then "What now": a 4-card `two-col` of mini-cards (828 px, 154 w), a good callout (169 px), a scope callout (192 px, 46 w) and a 25-word note.
- **Longest single block.** The index, ~2214 px (46% of the slide) and 295 words, with one button per slide in each row; the longest prose block on the slide is the scope callout, 46 words, 192 px.
- **Units already in use.** `concept-panel` (SVG + legend + detail), 59 `concept-link` buttons in groups, `two-col` with 4 mini-cards, `callout` x2, `muted small`.
- **Verdict: LEAVE.** Nearly half the slide is the index of all 59 slides, which is what "every slide in one view" means, and the rest is a four-card grid and two callouts that are already units.
- **Note.** If the index has to be shorter, the only lever is collapsing tracks behind a disclosure. Nothing in this slide is a disclosure today; the deck's one existing long-list pattern is the mobile route dropdown, which is chrome, not a slide unit. That is new UI, not a restructure.

## 10. delegation

`src/content/atlas.html` line 461 · Understand, Go further · **3964 px, 704 words**

- **What the length is.** About 230 words of article prose including its two captions (the lead 47 w, three short paragraphs of 39, 22 and 32 w, a 3-item `plain-list` of 52 w), plus three components: a coordinator/worker diagram with edge lines (462 px, 26 w), the 5-school comparison table (1110 px, 110 w, already card-stacked below 760 px via `.school-table`), and the tabbed school entries (1243 px, 324 visible words in the default Subagents entry: four fields, an example and a source; all five entries total 1437 words in the registry).
- **Longest single block.** The tabbed entries, 1243 px (324 words visible; 310 for the school itself). Second: the school table, 1110 px (110 words).
- **Units already in use.** `diagram` with branch/fan edges, `school-table` (thead hidden, rows as cards below 760 px), chooser tabs with a `dl` of 4 fields per school, `plain-list`, captions.
- **Verdict: LEAVE.** The article's own prose is about 230 words including captions; the height is two comparison components and a diagram, all already visual, with no paragraph wall to break up.
- **What this slide does not need from me.** The five schools appear twice: as a 5-row table (1110 px) and as tabbed entries (1243 px). The table's "Best when" and "Main cost" columns are the `suits` and `cost` fields the entries expand. Dropping the table would take 1110 px (28%) off the slide, but it is the only side-by-side view, and removing it is an information-architecture choice, not a restructure, so I have not counted it as STRUCTURE. The `All` tab (1437 words in one column) is the long view; the default is one school.

## 11. whole-program

`src/content/build.html` line 32 · Build, From zero to a loop · **3890 px, 540 words**

- **What the length is.** The annotated script (1790 px: 41 code lines, 22 notes, 181 words of notes), then a 7-row table of "Part of the script / What it is / Where it is built" (1161 px, 117 w), with 35 + 78 + 33 = 146 words of prose around them and two callouts (187, 147 px).
- **Longest single block.** The script, 1790 px (181 words beside the code). Second: the 7-row table, 1161 px (117 words).
- **Units already in use.** code block with per-line notes, `table-wrap`, `callout` x2, `code-toast`.
- **Verdict: LEAVE.** 1790 px is the annotated script and 1161 px is the map of where each part gets built; the walkthrough is the point of the slide.
- **Note.** The 78-word paragraph under the lead ends with two reassurance sentences ("Nothing in this track is required to use an agent. Everything from Understand stands on its own if you stop here"). Cutting them saves about 90 px of 3890 and loses the permission to stop here, which rule 10 of EDITORIAL.md asks for. Leave them.

## 12. folder-loop

`src/content/build.html` line 387 · Build, Beyond the loop · **2958 px, 414 words**

- **What the length is.** A six-box diagram with a return line (688 px, 46 w), a `three-col` of six mini-cards (INSPECT / CLASSIFY / PLAN / REVIEW / ACT / VERIFY, 1157 px, 174 w), a two-line code block (229 px, 29 words of notes), a callout (213 px, 50 w) and a `two-col` of two mini-cards (440 px, 78 w). Seven blocks in total.
- **Longest single block.** The six mini-cards, 1157 px (174 words). No standalone paragraph is longer than 25 words.
- **Units already in use.** `diagram` (6 boxes, two rows, return glyph), `three-col` with 6 `mini-card`s, code block with notes, `callout`, `two-col` with 2 `mini-card`s.
- **Verdict: LEAVE.** With 414 words and 2958 px, the height is a diagram and six cards, which is the break-up the slide was asked for; there is no standalone paragraph over 25 words.
- **Note.** The 1157 px is finding 1 in action: six mini-cards in a `three-col` are six stacked boxes on a phone (193 px each). Nothing here gets shorter by turning it into another unit.

## 13. call

`src/content/build.html` line 154 · Build, From zero to a loop · **2861 px, 527 words**

- **What the length is.** A `script-ref` line (59 px), the lead (29 w), a 62-word explanation of an endpoint and request (158 px), the annotated request (796 px, 93 words of notes plus 6 code lines), a `runbox` reply (224 px), a 78-word paragraph on "what you are actually renting" (203 px), three stacked callouts (345, 255, 192 px) and a 4-item `criteria` list (308 px).
- **Longest single block.** The annotated request, 796 px (93 words beside the code). Longest paragraph 78 words (203 px); longest callout 77 words (345 px).
- **Units already in use.** `script-ref`, code block with notes, `runbox`, `callout` x3 (one warning), `criteria` (4).
- **Verdict: LEAVE.** 796 px is the annotated request and 224 px its scripted reply; the rest is a paragraph and three callouts that each make one point.
- **Note.** The three callouts after the code total 792 px. "The shape repeats, the details differ" (71 words, 255 px) is the generalisation; merging it into "The setup lines" would produce one 420 px callout, which is why I would leave both.

## 14. loop

`src/content/build.html` line 342 · Build, From zero to a loop · **2769 px, 389 words**

- **What the length is.** The annotated loop (559 px, 60 words of notes, 12 focused lines), a 5-row "Missing / What goes wrong / Where it is covered" table (853 px, 105 w), a mini-card on the three Python shapes (379 px, 70 w), the interactive `loop-demo` (370 px, 36 w), a callout (102 px, 23 w), a good callout (169 px, 36 w) and 52 words of lead-in prose.
- **Longest single block.** The 5-row table, 853 px (105 words). Second: the annotated loop, 559 px.
- **Units already in use.** code block with focused lines and notes, `mini-card`, `loop-demo` (stages + payload + controls), `table-wrap`, `callout` x2.
- **Verdict: LEAVE.** 853 px is the gap table and 559 px the annotated loop; total text is 389 words across four units.
- **Note.** "Read it as five steps. Ask the model. Read the reply. Decide whether to act. Act. Report what happened. Then do it again." (23 w, 102 px) is a five-item list written as a sentence. A `plain-list` would read better but is about 200 px against 102, and it would repeat the five steps the code notes already label, so I would leave it.

## 15. mock-tool

`src/content/build.html` line 278 · Build, From zero to a loop · **2753 px, 481 words**

- **What the length is.** Two code blocks: the 5-line mock (271 px, 50 words of notes) and the real `move_file` with its checks (1010 px, 144 words of notes, 21 lines), plus a `runbox` (95 px), a `three-col` of three mini-cards (554 px, 95 w), a 43-word bridge paragraph (113 px), a warning callout (124 px) and a 62-word good callout (214 px).
- **Longest single block.** The real `move_file`, 1010 px (144 words beside the code). Second: the three mini-cards, 554 px (95 words).
- **Units already in use.** code block with per-line notes x2, `runbox`, `three-col` with 3 `mini-card`s, `callout` x2.
- **Verdict: LEAVE.** 1010 px is the real tool with a note on every check and 554 px is three cards; the code is the lesson and every line already has its meaning beside it (the house rule at the end of EDITORIAL.md).
- **Note.** 194 of the slide's 481 words sit beside code lines. Outside the code there are 287 words in cards, a paragraph and two callouts.

## 16. data-edges

`src/content/build.html` line 483 · Build, Beyond the loop · **2672 px, 436 words**

- **What the length is.** A 2-row, cols-2 diagram with edge lines (474 px, 41 w), a `two-col` of four mini-cards naming the four boundaries (651 px, 81 w), a callout with the folder worked example (389 px, 82 w), a `two-col` of two cards (395 px, 62 w), a warning (214 px), a good callout (169 px) and a 35-word note.
- **Longest single block.** The four-card `two-col`, 651 px (81 words). The longest prose block is the 82-word callout (389 px).
- **Units already in use.** `diagram cols-2` with edges, `two-col` x2 (4 cards, then 2), `callout` x3, `muted small`.
- **Verdict: LEAVE.** 436 words in a diagram, six mini-cards and three callouts; the 82-word callout is the only prose block over 50 words and it is the concrete instance of the four cards above it (rule 7, examples with consequences).
- **Note.** The last line (35 words, 72 px) is pure navigation ("the provider slide covers... Slide 57 of the Run locally section covers the other end"). It repeats two refs the deck already shows in the Related panel and is the only thing I would take off this slide.

## 17. capabilities

`src/content/atlas.html` line 418 · Understand, Go further · **2420 px, 337 words**

- **What the length is.** 337 words across a `three-col` of three mini-cards (554 px, 73 w), a 5-row "Cost / What happens" table (640 px, 96 w), a `three-col` of three more mini-cards (486 px, 65 w) and two callouts (147, 139 px), with a 25-word lead and a 13-word line.
- **Longest single block.** The 5-row cost table, 640 px (96 words). Second: the first `three-col`, 554 px.
- **Units already in use.** `three-col` x2 with 6 `mini-card`s, `table-wrap`, `callout` x2 (one warning), one `concept-link` button.
- **Verdict: LEAVE.** 337 words in two card rows, a 5-row table and two callouts; nothing here is unbroken prose, and the table rows are one sentence each.
- **Note.** At 2420 px this is the shortest of the 17. The owner named it, and the honest answer is that its height is six cards and a table.

---

## Summary for decisions

- **3 STRUCTURE:** first-run-install (follow-along block -> two step rows), run-local (smallest-first-run card -> three step rows), size (estimating-memory paragraph -> three step rows, at about +270 px).
- **5 TRIM:** tool-basics (94 w, 18%), intro (83 w, 10%), where-text-goes (63 w, 11%), first-run-settings (36 w, 8%), context (40 w, 8%).
- **9 LEAVE:** whole-map, delegation, whole-program, folder-loop, call, loop, mock-tool, data-edges, capabilities.
- **One decision for you rather than a restructure:** delegation's table and its tabbed entries carry the same five schools; dropping the table is 1110 px (28% of that slide).
