# Curriculum audit and change proposal

Date: 2026-12-17
Scope: read-only audit of `src/content/*.html`, `src/content/*.js`, `src/content/*.data.js`, `src/content/tracks.js`, `EDITORIAL.md`, `docs/STATE.md`, `docs/DECISIONS.md`, `docs/research/*.md`, `README.md`, and the built `dist/agenting.html`. Slide numbers are absolute. Branch: `audit/curriculum`.
Method: full read of all 41 slides and the editor/author contracts; Python checks over the source and built file; a local execution probe of the slide 15 script's tool-calling logic against the slide 20 field contract. No slide, data file, style or script was edited. This file is the only change.

## 0. Verdict

The guide's spine is strong: a concrete running example, an overview-before-parts build track, a clear permissions and data-safety thread, and a genuinely even-handed local track. The editorial rules are mostly honoured in tone. The structural invariants all hold: 41 slides numbered 00 to 40, every article carries the five required attributes, every `data-go` target is in range, every `.script-ref` anchor exists, no em dashes in `src/`, and `python tools/build.py` succeeds (442,924 bytes, no em dashes in the built file).

The main risk is not tone. It is that the Build track's central artefact, the loop on slides 15 and 24, does not run as written, and several slides describe checks or behaviour that the shown code does not have. A reader who follows the track from zero and types the finished script gets a `TypeError` on the first tool call. That is fixable without adding or renumbering a slide.

Priority summary:

| Priority | Count | Theme | Examples |
|---|---|---|---|
| P0 | 6 | The loop is presented as working but fails, and several stated facts contradict the code | parameter names, identifier case, `while` vs `for`, line counts, image "one pass", 4-bit size |
| P1 | 7 | Lesson-to-script mapping and claims exceed the code | slide 16 anchor, setup block never taught, slide 25 overclaim, slide 29 three layer lists, slide 2 assistance card |
| P2 | 6 | Cognitive load, sequence and track coherence | slide 14 is 693 words with six topics, slides 27 and 30 duplicate protocol, no practical local path, missing dict explanation |
| P3 | 5 | Counts, transitions and stale docs | "fifteen steps", "twenty lines", STATE/DECISIONS/placement-audit drift, EDITORIAL em-dash conflict |

Nothing here requires a new numbered slide or a renumber. Every proposed change fits in existing slides, data files or docs.

## 1. Checks run and results

| Check | Result |
|---|---|
| `python tools/build.py` | Pass. `dist/agenting.html`, 442,924 bytes. |
| Slide count and numbering | 41 `<article>` elements, numbered 00 to 40, no gaps or duplicates. |
| Required slide attributes | All 41 have `data-slide`, `data-track`, `data-kicker`, `data-title`, `data-subtitle`. |
| `data-go` targets | 77 links, all between 0 and 39. The map index remains generated from `DECK_NAV`. |
| `.script-ref` anchors | 8 links on slides 16 to 23; all target `#slide-15~blk-*`; all six block ids exist (`blk-setup`, `blk-ask`, `blk-tools`, `blk-loop`, `blk-check`, `blk-call`). |
| Em dashes | 0 in `src/`, 0 in `dist/agenting.html`. |
| Inspector data | `DECK_SLIDES` keys cover 0 to 40 (15 + 16 + 9 + 1). Related-slide references are all in range. |
| Map graph | 12 nodes, 12 edges; every node points at a real slide. |
| Running-example numbers | 12 files, 9 likely moves, 3 left for review, 0 deleted. Consistent across slides 1, 5, 6, 8, 9, 10. |
| Slide 15 code | 41 physical lines, 31 non-blank; three functions, two tools, one allow-list, one loop. |
| Slide 15 tool call probe | Fails for both tools (see F1). |

## 2. Curriculum shape

| Track | Slides | Promise | What works | Main risk |
|---|---|---|---|---|
| Understand | 00 to 14 | One folder, twelve files, request to verified result | Case study is concrete; separation of proposal, action and verification is repeated well; permissions, data and cost trade-offs are honest | Slide 00 and slide 14 are overloaded; slide 2's assistance card conflicts with the slide 0 screenshot strip |
| Build | 15 to 30 | Whole script first, then one part per slide, then the loop | Overview, parts, whole is the right sequence; mocks before real tools; allow-list is the right centre | The script does not run as written; lesson snippets use different names; slide 25 claims a mapping the code does not have; slides 27 and 30 repeat the protocol rationale |
| Run locally | 31 to 39 | Weights, quantization, memory, local trade-offs | Quantization and memory explanation is accurate and well teased; slide 39 states both sides plainly | Slides 36 to 37 drift from "run locally" into general modality survey; the track promises running locally but never offers a way to try it |
| The map | 40 | Concept graph, index, closing choice | Good closure; four honest positions; graph and index work | Data panel says "every slide in all three tracks" while there are four track entries; minor |

## 3. Findings

Each finding names the evidence, why it matters for a reader, and the smallest change that closes it. Line numbers are in the current files.

### P0: the loop and stated facts contradict the code

#### F1. The finished loop raises `TypeError` on its first tool call

Evidence:
- `src/content/build.html:27` defines `def move_file(name, destination)`.
- `src/content/build.html:41-42` builds fields from the reply and calls `TOOLS[decision["action"]](**fields)`.
- `src/content/build.html:206-208` teaches the reply fields as `file` and `to`.
- `src/content/build.html:199` shows `{"action": "move", "file": "invoice_042.pdf", "to": "Invoices"}`.
- `src/content/build.html:282` shows `{"action": "list"}` with no arguments, while `list_folder(folder)` at line 20 requires one.

Probe result: `move_file` gives `TypeError: move_file() got an unexpected keyword argument 'file'`; `list_folder` gives `TypeError: list_folder() missing 1 required positional argument: 'folder'`.

Why it matters: the Build track's promise is a loop the reader can understand and run. The mismatch is invisible until the first call, so a careful reader who types the script gets an error at the exact moment the slide says "you have now written an agent harness".

Change:
1. Rename `move_file` parameters to `file, to` on slide 15 (lines 27-28), on slide 21 (line 217-221) and on slide 22 (lines 245-265, including the real version). Keep the return shape.
2. Make `list_folder(folder=None)` or have the `list` example carry `"folder": "."` on slide 20 and slide 23. Prefer optional argument: it keeps the minimal model reply valid.
3. Update slide 20's field table (`action`, `file`, `to`) and slide 21's snippets to the same names.
4. Add a one-line smoke check to the audit checklist or a comment: replay slide 15 with a mocked `ask_model` for `list`, `move`, `done`.

Acceptance: a local probe using only the code shown on slides 15, 20 and 24 executes all three actions and prints a result for each.

#### F2. Identifiers change between the whole script and the lessons

Evidence:
- Slide 15 defines `API_KEY` (line 6) and `MESSAGES` (line 8).
- Slide 18 uses `api_key` (line 135) without defining it.
- Slide 20 uses `messages[0]` (line 188).
- Slide 23 uses `messages.append` (lines 275-278) and `messages` in its runbox (line 281).
- Slide 24 uses `MESSAGES` and `MESSAGES.append` (lines 301-310).

Why it matters: the lessons claim to be pieces of the same script. A beginner pasting them together gets `NameError` or an empty list. It also weakens the "same script comes back" payoff on slide 24.

Change: align lesson snippets with slide 15: uppercase `API_KEY` and `MESSAGES` in slides 18, 20 and 23; use `"model": MODEL` on slide 18 or note that the literal is the model name; add a hint on slide 18 that capitals are constants defined at the top of the script. Alternatively lowercase the whole script, but uppercase constants read better for beginners and require fewer edits.

Acceptance: every identifier used in slides 16 to 24 is defined either on slide 15 or in that same slide, with exact case.

#### F3. Line-count claims disagree with the code

Evidence:
- Slide 15 subtitle: "Thirty-five lines" (`build.html:1`).
- Slide 15 code: 41 physical lines, 31 non-blank.
- Slide 15 inspector: "about 40 lines" (`build.data.js:661`).
- Slide 24 nav note: "The harness in twenty lines" (`tracks.js:321`).
- Slide 24 inspector: "about twenty lines" (`build.data.js:369`).
- Slide 24 loop block: 12 physical lines.

Why it matters: in a track whose subject is reading code precisely, an off-by-six line claim is the first thing a careful reader checks.

Change: remove the count from the slide 15 subtitle or state "Forty-one lines"; change slide 15 data to "41 lines"; change slide 24 nav and data to "the loop, in twelve lines" (the block is 12 lines). Use one counting convention: physical lines.

#### F4. Slide 17 promises `while`; slide 24 uses `for`

Evidence: `build.html:114` says the harness "uses `while` with a condition that can stop it. You will meet that in slide 24." Slide 24 uses `for turn in range(10)` (line 299) and describes ten turns as the cap.

Why it matters: the reader meets a different construct than promised. The cap is the better beginner design, so the prose should follow the code, not the reverse.

Change slide 17's sentence to: "it does not know in advance how many times it will go round, so it repeats a fixed maximum number of times and stops early when the reply says done. You will meet that on slide 24." No code change.

Also already false in slide 24's inspector: roadblock "The loop never ends" offers "Add an iteration cap" (`build.data.js:394-398`), but the cap of ten is already there. Change the response to "The cap of ten already stops it; check why the model is not replying done, and raise the cap only after that."

#### F5. Slide 36 says an image is produced "in one pass"

Evidence: `local.html:140` branch box says "Image model: produces an image, in one pass". The lead at line 121 and slide 37 at lines 160-161 explain diffusion as a series of denoising steps, with nothing complete until the last steps.

Why it matters: direct internal contradiction in the same track, on the slide whose job is to separate token generation from diffusion.

Change: "produces an image, in a series of steps" or "produces one image per request". Prefer the first because it contrasts with "tokens, one at a time".

#### F6. The 7B 4-bit size changes between slides 34 and 35

Evidence: `local.html:80-84` gives 4-bit 7B "About 3.5 GB". `local.html:98-102` gives 7B at 4-bit "About 4 GB" (and 13B at 4-bit "About 7 GB"). Both tables say "weights alone" and illustrate bits times parameters.

Why it matters: the tables are arithmetic the reader can do in their head. Inconsistent rounding looks like an error in the method, not a rounding choice.

Change: slide 35 table to "About 3.5 GB" and "About 6.5 GB". If the author wants overhead included, label that column "weights, rounded" and say so. Do not silently round one row.

### P1: mapping, claims and contract consistency

#### F7. The script-to-lesson map is incomplete and one anchor points at the wrong lesson

Evidence:
- Slide 16 carries `.script-ref` "Lines 1 to 5" to `#slide-15~blk-setup` (`build.html:64`). Lines 1 to 5 are import, `API_KEY`, `MODEL`, `MESSAGES`. Slide 16 teaches `print`, a variable and output; it contains none of lines 1 to 5.
- The `blk-setup` block itself has `data-go="18"` (`build.html:4`). So from slide 16, the reader goes to slide 15, clicks the highlighted setup block, and lands on slide 18, not 16.
- The setup block is never taught: slide 18 covers the request and `api_key` but not `import os`, `API_KEY` from the environment, `MODEL`, or the initial `MESSAGES` list in one place.
- Slide 15's five-parts table (`build.html:48-54`) maps `def list_folder, def move_file` to "Slides 22 and 23". `list_folder` is introduced on 21, `move_file` on 22, and 23 is return-to-model.
- The same table maps `MESSAGES` to "Slide 23"; it is defined at line 5 and explained as memory on 23. There is no row for lines 1 to 5.
- `blk-check` (lines 38-40) is taught on slide 21, but slide 21's `.script-ref` points only at `blk-tools` (lines 20 to 28). No lesson links `blk-check`.

Why it matters: the cross-reference apparatus is the main navigation promise of the Build track. A reader who follows it from slide 16 is sent to a lesson that does not cover the link, and the setup is the one part with no home.

Change:
1. Give lines 1 to 5 a home. The smallest fix: slide 18 already explains the key and the model name; add a short "Where these come from" callout covering `import os`, `API_KEY`, `MODEL`, `MESSAGES`, and the `import os` line, and change slide 16's `.script-ref` to a plain link to the top of slide 15 (or remove it). Keep `blk-setup`'s `data-go=18`.
2. Correct the slides 15 table rows: `list_folder` -> 21 and 22, `move_file` -> 22, `MESSAGES` -> 18 and 23 (or "15 and 23"), and add a "Setup (lines 1 to 5)" row -> slide 18.
3. Have slide 21 link both `blk-tools` and `blk-check`, or widen its label to "Lines 20 to 28 and 35 to 37". The block ids stay as they are.

#### F8. Slide 25 claims every case-study box is a line of the reader's loop; several are not

Evidence:
- Slide 25 title: "The same loop, with twelve real files". Subtitle: "The case study drew these steps as boxes. Here is which line of your loop does each one." (`build.html:335`).
- The slide 24 loop contains no classify, plan, review or verify code: lines 335-357 map to lines that do not exist in that loop. `input()` first appears on slide 25 itself (`build.html:348-350`); the plan list and verification call are not shown; `list_folder` still returns two example names (`build.html:20-21`, slide 22).
- Closing callout: "Everything the case study drew as a box is a line you can point at" (`build.html:352`) and "You now have every part of that" (line 336).
- Slide 25 table claims `move_file` has a "destination check" (line 342), but the real `move_file` on slide 22 (lines 260-265) only checks whether the target exists; it does not check containment inside the chosen folder, nor that the filename was listed, although slide 22's warning at line 267 says it does. Slide 24's table then says those checks are "covered" on slides 22 and 25 (line 327).

Why it matters: this is the convergence slide that is supposed to prove understanding. It currently overstates what has been built, and claims a path check that the only real tool does not implement. That collides with editorial rules 5 and 7 and with the guide's own "model proposes, your program checks" thread.

Change:
1. Either add the missing checks to the real `move_file` snippet on slide 22 (containment under a chosen base folder, filename listed, destination does not exist) and label the slide 25 code block as "new lines you would add", or relabel slide 25 honestly: "Here is what each case-study phase would add to your loop", and mark built versus not-yet-built phases in the table.
2. Remove "It cannot be talked out of asking" as a claim about the current loop until the human gate is shown, or label the line as the new function call.
3. Change "twelve real files" to "the folder's twelve files" and note that `list_folder` is a two-file mock in the walkthrough.
4. Add the containment check to slide 22's real `move_file` or delete the claim from slide 22's warning and slide 24's table. Prefer adding the check: it is the one place the guide teaches it in code.

#### F9. Slide 29 has three different five-layer lists

Evidence (`build.html:428-451`):
- Subtitle: limit in the loop, check in the tool, redaction, scope on the credential, human at the door. No allow-list listed separately.
- Five steps: cap loop, allow-list tools, check before write, redact, scope credential. No human gate.
- Table: loop cap, allow-list, path check, redaction, human gate. No credential scope.
- Nav note: "Five layers a beginner can set" (`tracks.js:351`).

Why it matters: this slide is the summary of safety. A reader cannot tell which five layers the author means, and the human gate appears in the subtitle and table but is offered nowhere as a step.

Change: choose one list and use it in all four places. Recommendation: six layers, since all six are real: loop cap, allow-list, argument and path check, redaction, credential scope, human gate. Update the subtitle, add step 6, add a credential-scope row to the table, and change the nav note to "Six layers a beginner can set". If the author wants to keep five, drop one consistently and say why.

#### F10. Slide 2's AI-assistance card contradicts the slide 0 screenshot strip

Evidence:
- `atlas.html:112`: "AI ASSISTANCE | A suggestion, not an action | A chatbot that suggests where files should go, or the completion an editor offers as you type. Neither has tools to change the folder."
- Slide 0 shows an editor panel (VS Code with Copilot) where the agent session has "one changed file" (`atlas.html:20-23`), and the same product offers autocomplete.

Why it matters: the guide's own opening evidence shows an editor assistant changing files. The card's category is really "assistance without tools", not "AI assistance" as a product class, and the wording invites the reader to conclude the guide contradicts itself.

Change: retag and rewrite the card as capability, not product: "AI ASSISTANCE, NO TOOLS: a chat that only suggests, or autocomplete. The provider can also offer an agent mode in the same window; what separates this card from the next is whether tools are invoked." Keep the automation and agent cards. This closes the third-review "make agents recognisable" thread as well.

#### F11. Slide 27 and slide 30 both explain why a protocol exists

Evidence:
- Slide 27 has a section "Why a protocol exists" (`build.html:400-401`) that defines a protocol, names MCP, and says the pattern is what matters.
- Slide 30 is titled "Why a protocol exists at all" (`build.html:454`) and makes the same argument with a diagram and a table.
- Slide 30's subtitle, "Because they have something you do not", has no antecedent in the subtitle.

Why it matters: slide 30 reads as a rerun of slide 27, which weakens the last lesson of the track. The connector material on 27 is strong enough without the protocol section.

Change: remove the "Why a protocol exists" paragraph from slide 27 (`build.html:400-401`) and replace it with one forward link: "Slide 30 covers why this becomes a standard." Keep slide 30 as the payoff. Rewrite slide 30's subtitle to name the subject: "Because a published tool already speaks to a system you do not reach directly."

#### F12. Slide 25 still frames the window as a product add-on

Evidence: `build.html:355` lists under "WHAT A PRODUCT ADDS" the phrase "a window you click through instead of a terminal". DECISIONS.md line 75 says slide 25 "no longer lists 'a desktop interface' as what a product adds". The wording changed but the framing did not; it still makes the terminal the core and the window an extra. That contradicts slide 0's "not a particular kind of window" (`atlas.html:5`) and the seven-interface strip.

Why it matters: this is the exact tension the third external review raised and the placement audit flagged. It is one phrase away from being fixed.

Change: replace "a window you click through instead of a terminal" with "an interface you prefer (terminal, editor panel, desktop app or chat)". If a product adds anything interface-wise, it is convenience and support, not the existence of a window.

### P2: cognitive load and curriculum coherence

#### F13. Slide 14 is a 693-word multi-topic slide and closes the first track at a dead end

Evidence: measured visible text is 693 words for slide 14, against a deck median near 400. It covers the harness options table, Windows installation and package managers, file types, what a terminal is, a four-step first experiment, and "Questions and discussion" (`atlas.html:287-325`). Slide 0 is 777 words and also carries the interface strip, definition, terminology contract, goals and navigation cards.

Why it matters: editorial rule 6 ("one idea per slide") and rule 9 assume the beginner can leave each slide with one thing. Slide 14 is where a reader who is still deciding whether to install anything gets five things at once. Its closing heading "Questions and discussion" also reads like the end of the guide, with no pointer to slide 15, so a linear reader may stop at 14.

Change:
1. Keep the options table and the four-step experiment on slide 14.
2. Move the Windows installation detail (EXE/MSI/ZIP/package managers, terminal explainer, help flag) into an existing later home: slide 16 already says "the last slide of the case study covers where to get software on Windows" (line 89), so either point slide 16 to a compact callout or reduce slide 14's install section to three bullets and a link.
3. Replace "Questions and discussion" on 14 with a bridge: "Next: slide 15 shows the same loop as a short script." Keep the discussion prompt for slide 40 if wanted.
4. Slide 0 can keep its density as the map, but consider moving the "note on navigation" card into the rail help or the map slide.

#### F14. The Build track assumes dictionaries, unpacking and comprehensions without teaching them

Evidence: slide 15 and 24 use dictionaries (`MESSAGES`, `TOOLS`, `decision`), `.get` (`build.html:223`), comprehension syntax and `**fields` (`build.html:307-308`), `os.environ` (line 6), `json.loads`, `try/except` and `raise SystemExit` (slide 25). The lessons explain `.get` on slide 21 and `try/except` on 20, but never explain what a dictionary literal is, what `**` does, or how to read line 38 of the script. Slide 24's hint says "Everything except the action name", which tells the reader the meaning but not the syntax.

Why it matters: the track says "You do not need to know how to program" (slide 16). The step from `print` and `for` to `{k: v for k, v in ...}` is the steepest unmarked step in the guide.

Change (no new slide): add one small explanatory card on slide 21 or 24 titled "How to read that line": a dictionary is a lookup from a name to a value (the allow-list is one); `**fields` unpacks a dictionary into named arguments; line 38 is a comprehension that copies every field except `action`. Keep it to three sentences. Where possible, let the reader skip writing it: "you only need to read this line".

#### F15. The local track promises "run locally" but ends at criteria

Evidence: slides 31 to 39 never name a runtime, packaging format or first run; a search of `src/` for Ollama, LM Studio, llama.cpp, vLLM finds nothing. Slide 39 ends with four decision criteria and an opinion, then the map. Slide 35 tells the reader how to estimate memory and slide 34 explains quantization, but no slide says how to actually obtain or start a model.

Why it matters: the track name and README promise "what changes when the model runs on your machine", which a reader reasonably reads as "how I would do it". The track is a strong conceptual comparison; it is not yet a route to a first local run, unlike the Build track's concrete walkthrough.

Change: two honest options, author's choice.
- Option A: add a compact "smallest first run" box to slide 39: choose a runtime, download a small quantized model, run offline, measure tokens per second and memory; name three or four runtimes as examples, not a ranking, and state the licence and disk caveats. No new slide.
- Option B: state in slide 31 and in the track case note that this track is a comparison, not a setup guide, and point readers to the slide 14 habit of changing one thing at a time.

#### F16. Slides 36 to 38 drift from "run locally" into general modality survey

Evidence: the track note and caseNote promise "what running it yourself means". Slides 36 and 37 are mostly general language vs image architecture and generation timing; only the closing section of 36 ("Why the distinction matters locally") and the privacy callout of 38 tie back. Slide 38 is clearly local-relevant (audio stays on the machine). Slide 37 has no local-specific section.

Why it matters: a reader who came for local inference spends three slides on modality fundamentals that belong to a "what a model is" group. It is not wrong material; it dilutes the track promise.

Change: either move slides 36 to 38 to the "What a model is made of" group in `DECK_NAV` if the rail groups are meant to be thematic, or add one local sentence to the open of 36, 37 and 38 ("here is what that means if you run each locally"). The second requires no structural change. Also make slide 37's lead name the local cost unit (time and memory per token) to justify its place.

#### F17. Transitions and terminology need two bridging sentences

Evidence:
- Slide 14 ends the Understand track with no forward pointer; slide 15 starts cold ("This is the finished script").
- Slide 19 and 21 say "your program"; slides 3 and 31 say "harness"; slide 0's strip says "an agent is a program with a loop in it" while the formal definition on the same slide omits the loop.
- Slide 30 has a bridge to the local track; slide 39 ends with criteria and a good callout but no pointer to slide 40, though the map is the next slide.

Why it matters: beginners use the transitions to build the map. "Program", "harness" and "agent" are exactly the words the terminology contract says are never swapped.

Change:
1. Add the bridge on slide 14 (see F13).
2. On slide 3 or 19, add one sentence: "In the Build track, the program you write is the harness."
3. On slide 0, add to the definition callout: "The loop of ask, act and check is what makes the system an agent; the window is only where you talk to it." Or remove "an agent is a program with a loop in it" from the strip paragraph if the definition is meant to be the only contract.
4. On slide 39, end with "Slide 40 draws the whole map" if the closing callout stays.

#### F18. "Fifteen steps", "twenty lines" and "all three tracks" counts need one pass

Evidence:
- Build has 16 slides (15 to 30). The print-to-loop sequence is slides 16 to 24, 9 slides. The phrase "in fifteen steps" appears on slide 40 (`map.html:42`) and in `tracks.js:268`, and "Fifteen steps from print to a loop" in `tracks.js:53`. It matches neither boundary cleanly.
- Slide 24 nav note "in twenty lines" and data "about twenty lines" (see F3).
- `map.data.js:15` says the map links to "Every slide in all three tracks", while `DECK_TRACKS` has four entries and the map itself is the fourth.

Why it matters: these are small, but the index is the one place a reader counts things.

Change: on the map and in `tracks.js`, say "sixteen slides" for the Build track or "nine lessons from print to a loop, then six beyond". Say "Every slide in the three reading tracks". Fix the "twenty lines" with F3.

### P3: documentation drift and contract alignment

#### F19. EDITORIAL.md permits em dashes; STATE and the build gate ban them

Evidence: `EDITORIAL.md:43-46` says "Em-dashes are rationed, not banned". `docs/STATE.md:51-53` says no em-dashes anywhere in `src/`. The hard rule and the built-file check agree with STATE. Current `src/` has zero em dashes.

Why it matters: the editorial contract is described as the gate every content node passes. As written, a writer following it could add an em dash that the owner's hard rule and the zero-count check reject.

Change: rewrite the punctuation paragraph to state the house rule: "Em dashes are not used in this guide. Use a colon, a comma, a pair of parentheses, or a full stop." If the owner wants a softer rule for prose outside `src/`, state that scope explicitly.

#### F20. STATE, DECISIONS and the placement audit disagree about review 3 and repository state

Evidence:
- `docs/STATE.md:18` says "Six commits on `master`"; the branch currently has 16 commits in its history.
- `docs/STATE.md:72-74` lists review 3 as "Proposal not yet agreed"; `docs/DECISIONS.md:92-96` labels it "pending". But `docs/DECISIONS.md:75` records the interface strip as implemented, and slide 0 now carries seven cards.
- `docs/research/placement-audit.md` is written against the pre-screenshot state: it says there are no `<img>` tags in `src/`, quotes slide 26's old "natural interface" subtitle, and recommends a two-or-three-card strip. All are superseded by the current source.

Why it matters: the next person or agent picking this up will read STATE first (it says so) and act on stale facts. The owner also reads DECISIONS as the decision record; two entries about review 3 currently contradict each other.

Change:
1. STATE: update the commit count and the current-state date; move review 3 from "not yet agreed" to "implemented as an interface strip on slide 0; open questions remain about the number of examples and whether it privileges terminal agents".
2. DECISIONS: reconcile the "Review 3 (pending)" entry with the implemented entry; state what is settled and what is still open.
3. placement-audit.md: add a dated "Superseded" header at the top explaining that slide 0 now has the seven-card strip and that the shift analysis remains historical. Do not rewrite the audit; keep the record.
4. Add a line in DECISIONS for this curriculum audit and link to this file.

#### F21. DATA panels repeat stale claims from the slides

Evidence: `build.data.js` carries "about 40 lines" (line 661), "about twenty lines" (line 369), "What is missing: Limits, validation, logging" (lines 372-373, but the loop already has a ten-turn cap and the slide's own missing table lists context limits, not limits), and the roadblock "Add an iteration cap" (line 398). These mirror the slide-level findings and will survive a slide-only fix if not changed.

Why it matters: the inspector is part of the teaching surface and is indexed by the palette. A reader who opens the panel gets the old claim even after the slide is corrected.

Change: update the inspector rows whenever the matching slide is fixed. Add a checklist item: for each content change, search `*.data.js` for the old number, name or claim.

#### F22. The "four rules of the house" are not all enforced by the build

Evidence: `tools/build.py` produces the file but does not fail on em dashes, missing slide attributes, dead `data-go` targets or missing `DECK_SLIDES` keys. STATE's "How to check a change" is manual grep; the guide currently passes all those checks (this audit verified them by script).

Why it matters: the invariants are good, but they depend on memory. A small script or a few assertions in `build.py` would keep the zero-em-dash rule and the link integrity from regressing.

Change (optional, owner's call; no content impact): add a `tools/check.py` or a post-build verification block that checks the counts listed in section 1 and prints pass/fail. Do not add dependencies.

## 4. Proposed change set

Ordered so each batch can ship and be verified on its own. All edits are inside existing slides, data files or docs. No slide numbers change.

### Batch A: make the script true (P0)

Slides 15, 17, 20, 21, 22, 23, 24 and the matching inspector data.

1. F1: rename `move_file` parameters to `file, to`; make `list_folder(folder=None)`; update slide 20 field table and examples; update slide 21 and 22 snippets; add a smoke check.
2. F2: align `API_KEY`, `MESSAGES`, `MODEL` across slides 18, 20 and 23; add the constants hint.
3. F3: fix the 35/40/20 line claims in subtitle, nav and data; choose physical-line counting.
4. F4: rewrite the slide 17 `while` sentence and the slide 24 roadblock.
5. F5 and F6 are in the local track and can ship in Batch B, but they are one-line fixes.

Risk: low. No line count changes in slide 15 if the parameter rename stays one line. If `list_folder` gains a default, still one line. Re-run the slide 15 line map after editing. Do not add lines to slide 15 without updating the quoted line numbers on slides 16 to 23.

### Batch B: correct local-track facts (P0)

Slides 35 and 36.

1. F5: "in a series of steps" on slide 36.
2. F6: 3.5 GB and 6.5 GB on slide 35, or label the rounding convention.

Risk: none.

### Batch C: repair the lesson map and claims (P1)

Slides 15, 16, 18, 21, 22, 24, 25, 29 and `build.data.js`.

1. F7: give lines 1 to 5 a home on slide 18; change slide 16's anchor; correct the slide 15 five-parts table; widen slide 21's reference to include `blk-check`.
2. F8: add the real containment and listed-name checks to slide 22's `move_file`, or relabel slide 25 honestly; change "twelve real files" and "which line of your loop" wording; label new code.
3. F9: settle the six-layer list and propagate to subtitle, steps, table and nav.
4. F12: replace "a window you click through instead of a terminal" on slide 25.

Risk: medium for F8 because adding checks adds lines to slide 22 (not slide 15, so the line map is safe). If adding to slide 22, keep the mock on slide 15 unchanged and say "the loop does not change; the tool body does".

### Batch D: coherence and load (P1 and P2)

Slides 0, 2, 3, 14, 16, 19, 27, 30, 31, 36, 37, 38, 39, 40 and `tracks.js`.

1. F10: rewrite the slide 2 assistance card as "assistance without tools"; keep the example of both modes in one product.
2. F11: cut the protocol paragraph from slide 27, point to slide 30; rewrite slide 30's subtitle.
3. F13: trim slide 14's install section, keep the experiment, replace "Questions and discussion" with a bridge to slide 15.
4. F14: add the dictionary, unpacking and comprehension micro-card on slide 21 or 24.
5. F15 and F16: decide on the local "smallest first run" box or the scope statement; add local framing lines to 36 to 38.
6. F17: add the bridging sentences on slides 3 or 19, 0 and 39.
7. F18: fix the fifteen-step and three-track counts.

Risk: low to medium. Slide 14 is the only slide where cutting content could remove something the owner wants; confirm the install material has a new home before cutting. The local try-it decision is an owner choice, not a defect fix.

### Batch E: documentation alignment (P3)

`EDITORIAL.md`, `docs/STATE.md`, `docs/DECISIONS.md`, `docs/research/placement-audit.md`.

1. F19: em-dash rule in EDITORIAL.
2. F20: reconcile review 3 and commit state; mark placement-audit superseded; add this audit to DECISIONS.
3. F21: sweep `*.data.js` for every corrected number and claim.
4. F22: optional verification script.

Risk: none to the guide; low effort.

## 5. What not to change

- No new numbered slide. The shift analysis in `placement-audit.md` still holds: any insertion before 40 renumbers everything, breaks deep links, and disturbs the absolute slide references in prose and data. Slide 0's strip already answers review 3's recognisability request.
- Keep the fixed numbers: 12 files, 9 likely moves, 3 left for review, 0 deleted. All current occurrences are consistent.
- Keep slide 40 generated from `DECK_NAV`; do not hand-edit the index when making label changes. Change `tracks.js` and rebuild.
- Keep the overview, parts, whole sequence from DECISIONS. F7 repairs its map; it does not argue for a flat sequence.
- Do not recommend a specific local runtime as the correct one. If Batch D adds examples, label them as examples, not a ranking, and name at least one commercial and one open-source route if the author wants balance.
- Do not introduce em dashes in any replacement copy, including this proposal's suggested text.

## 6. Verification plan for whoever applies the changes

1. `python tools/build.py` completes; note the new byte size.
2. Slide count is still 41, numbered 00 to 40; all five attributes present.
3. Search `src/` and `dist/agenting.html` for the em dash character and for `&mdash;`; both counts must be 0.
4. Re-run the link checks: every `data-go` in range; every `.script-ref` `#slide-15~blk-*` resolves to an existing id; every `blk-*` has a `data-go` that points at a slide that actually explains it.
5. Replay the slide 15 script with a mocked `ask_model` returning, in order: `{"action":"list"}`, `{"action":"move","file":"invoice_042.pdf","to":"Invoices"}`, `{"action":"done"}`. Confirm all three tool calls succeed and that the message list contains the assistant reply and both results.
6. Probe the real `move_file` on slide 22 with: a valid move, a destination that already exists, a destination outside the chosen folder, and an unlisted filename. The last three must refuse.
7. Check each corrected claim in `*.data.js` with `grep` for the old wording.
8. Open `dist/agenting.html#slide-15`, `#slide-16`, `#slide-24`, `#slide-25`, `#slide-29` and `#slide-35` at desktop width and at 420 px; confirm code blocks, table widths and the inspector panel.
9. For Batch D, confirm slide 14's word count drops below roughly 550 without losing the options table or the first experiment.

## 7. Open questions for the owner

1. For F8, does "the loop is complete" include the path checks, or is the loop deliberately a minimal core with checks as the next lesson? If minimal is intended, relabel slide 25 rather than adding code.
2. For F15, should "Run locally" remain a conceptual track or become a first-run route? This changes the track promise, not just wording.
3. For F13, is the Windows installation material on slide 14 a deliberate part of "choose a starting point", or can it move next to slide 16's note where Python is first needed?
4. For F9, five layers or six? The six-layer version is more complete but changes the "five" wording in the nav note, slide 29 data, and the criteria.
5. For F10, is the distinction "assistance without tools" the one the guide wants to keep, or should "AI assistance" include editor agents with tools? The current answer affects the whole Understand track.

## Appendix A: slide inventory

Word counts are visible text with tags stripped, including code and captions.

| Slide | Title | Words | Role and audit note |
|---|---|---|---|
| 00 | Your AI subscription can do more | 777 | Frame, seven interfaces, definition, terminology. Dense; F10 and F17 touch it. |
| 01 | A familiar task: organize a messy folder | 167 | Running example, request, success criteria. Strong. |
| 02 | What the model does | 293 | Model boundary; assistance card contradicts slide 0 (F10). |
| 03 | The harness | 229 | System boundary; add program/harness bridge (F17). |
| 04 | Tools and access | 215 | Tool interface and permissions. Sound. |
| 05 | First inspect the folder | 175 | Inventory; context selection. Sound. |
| 06 | Classify what you can | 219 | Rules vs model; 9 + 1 + 1 + 1 result. Sound. |
| 07 | Make a plan | 235 | DAG; plan vs permission. Sound. |
| 08 | A plan is not permission | 197 | Boundaries; injection warning; 9 moves, 3 left. Sound. |
| 09 | Execute and verify | 185 | Loop; 9/3/0 outcome. Sound. |
| 10 | The normal path has interruptions | 183 | Recovery; eight then ninth. Sound. |
| 11 | Context and memory | 217 | Context, memory, retrieval. Sound. |
| 12 | Provider, harness, bill | 273 | Subscriptions, tokens, cost comparison. Sound. |
| 13 | Delegation and swarms | 183 | Bounded workers. Sound. |
| 14 | Start with one tool and one real task | 693 | Options, Windows install, terminal, first experiment, questions. Overloaded and ends track (F13). |
| 15 | The whole program, before the pieces | 570 | 41-line script; line-count, parameter and identifier problems (F1, F2, F3, F7). |
| 16 | Hello world | 427 | print and variables; script-ref points at setup and lands on 18 (F7). |
| 17 | A for loop | 410 | Loop and indentation; promises `while` for slide 24 (F4). |
| 18 | Calling a model | 466 | Request, key, reply; `api_key` case and missing setup (F2, F7). |
| 19 | The model returns text, not actions | 344 | Core mental model; sound. |
| 20 | Turn text into structured data | 357 | JSON, try/except; field names conflict with tool params (F1). |
| 21 | Interpret that object as a tool request | 395 | Allow-list; list_folder signature conflict (F1); no dict explanation (F14). |
| 22 | Mock the tool before you make it real | 378 | Mock and real tool; real version lacks checks it claims (F8). |
| 23 | Return the tool result to the model | 338 | Message list; case mismatch (F2). |
| 24 | Complete the loop | 352 | Loop; runtime failure (F1), while promise (F4), "twenty lines" (F3), dict syntax (F14). |
| 25 | The same loop, with twelve real files | 324 | Mapping overclaims (F8), window-as-add-on wording (F12). |
| 26 | What a tool really is | 550 | Command line, Coreutils, computer use. Dense but coherent. |
| 27 | External capabilities | 415 | Connectors and credentials; duplicates protocol rationale with 30 (F11). |
| 28 | What leaves your machine | 399 | Data flow and boundaries. Sound. |
| 29 | Guardrails a beginner can set | 402 | Three different five-layer lists (F9). |
| 30 | Why a protocol exists at all | 376 | Protocol payoff; subtitle antecedent, overlaps 27 (F11). |
| 31 | What a model actually is | 512 | Training vs inference, model/harness/agent; track scope (F15, F16). |
| 32 | A model is a file full of numbers | 481 | Weights, copy, snapshots. Sound. |
| 33 | Matrix multiplication, over and over | 451 | Worked arithmetic example is correct. |
| 34 | Fewer bits per weight | 439 | Quantization; 4-bit 7B is 3.5 GB here, 4 GB on 35 (F6). |
| 35 | Model size, quality, hardware | 492 | Memory tables; 7B 4-bit inconsistency (F6). |
| 36 | Language and image models | 463 | Modalities; "in one pass" contradicts diffusion (F5). |
| 37 | One token at a time | 474 | Generation timing; no local tie-back (F16). |
| 38 | Speech and voice models | 410 | Pipeline; local privacy angle. Sound. |
| 39 | Running it locally instead of renting | 528 | Trade-offs and criteria; no first-run path (F15). |
| 40 | You have reached the end | 525 | Graph, index, four positions, disclaimer. Sound. |

## Appendix B: slide 15 block map as currently written

| Block id | Physical lines | Content | Lesson links today | Issue |
|---|---|---|---|---|
| `blk-setup` | 1 to 5 | imports, `API_KEY`, `MODEL`, `MESSAGES` | Slide 16 points here; block's own `data-go` is 18 | Slide 16 does not teach this; setup has no lesson |
| `blk-ask` | 8 to 17 | `ask_model` | Slides 18 and 19 | Case mismatch with lesson snippets (F2) |
| `blk-tools` | 20 to 28 | `list_folder`, `move_file`, `TOOLS` | Slides 21 and 22 | Table on 15 says 22 and 23; parameter names conflict with reply (F1, F7) |
| `blk-loop` | 30 to 34 | `for`, parse, done check | Slides 17 and 20 | Slide 17 promises `while` (F4) |
| `blk-check` | 35 to 37 | allow-list refusal | No `.script-ref` links it; block's own `data-go` is 21 | Slide 21 teaches it but links only `blk-tools` (F7) |
| `blk-call` | 38 to 41 | field extraction, tool call, feed result back | Slide 23 | Field names conflict with tool names (F1); line 38 unexplained (F14) |

## Appendix C: suggested replacement copy

These strings are illustrative, written without em dashes, and kept short so they can be dropped into the slides.

- Slide 15 subtitle: "Forty-one lines that call a model, run a tool and loop. Read it once for the shape; every slide after this explains one part of it."
- Slide 17 ending: "An agent harness runs a loop. It does not know in advance how many turns it will take, so the script repeats a fixed maximum number of turns and stops early when the reply says done. You will meet that on slide 24."
- Slide 24 nav note: "The loop, in twelve lines".
- Slide 24 subtitle: "One loop, five steps, repeated until a stopping condition is met. This is the harness."
- Slide 35 row: 7B at 4-bit "About 3.5 GB"; 13B at 4-bit "About 6.5 GB".
- Slide 36 branch box: "produces an image, in a series of steps".
- Slide 29 nav note, if six layers: "Six layers a beginner can set".
- Slide 2 assistance card: "A chat that only suggests, or autocomplete. Neither invokes tools. The same product can also offer an agent mode; what separates it from the agent card is whether tools are called."
- Slide 27 forward pointer: "Slide 30 covers why this becomes a standard."
- Slide 30 subtitle: "Because a published tool already speaks to a system you do not reach directly."
- Slide 25 product card: replace "a window you click through instead of a terminal" with "an interface you prefer (terminal, editor panel, desktop app or chat)".
- Slide 14 bridge: "Next: slide 15 shows the same loop as a short script."

## 8. Concept map: context, memory, skills, harness

This section answers the review that commissioned the audit ("connect models, context, memory, skills, and the agent harness"). It is separate from Batches A to E: the correctness fixes still stand, and the concept work below assumes they have landed where they overlap. Review section references are to the original review dated 2026-12-17.

### 8.1 Where each concept is taught today

| Concept | Slides | Status | Note |
|---|---|---|---|
| Model inference and weights | 2, 31, 32, 33, 34 | Adequate | Slide 31 separates training from inference and says the file does not learn from your conversation; 32 and 33 explain weights and arithmetic; 34 shows a real weight change (quantization). |
| Context and context window | 11, 19, 23, 24, 35 | Adequate, window thin | Slide 11 defines context and what it contains; 23 says the message list is what "context and context windows" mean; 24 and 35 mention growth limits. No explanation of a fixed window being filled, truncated or priced. |
| System instructions, user prompts, conversation history | 15, 18, 20, 23 | Thin | Only `user` and `assistant` roles appear (23). Some APIs offer a `tool` role (23). There is no `system` role, no system prompt, and the guide's script puts its instruction in a `user` message. Slide 20 edits `messages[0]`, a user message. The distinction the review asks for is absent. |
| Tool descriptions and tool results | 4, 21, 23, 27, 30 | Adequate | Slide 21 explains "tool calling" and the list of descriptions a provider receives; 27 and 30 show name, description, schema and result; 23 feeds results back as messages. |
| Files and documents as context | 5, 11, 18, 28 | Adequate | 5 selects metadata and excerpts instead of sending everything; 11 names document excerpts; 18 and 28 trace what leaves the machine. |
| Retrieval | 11 | Thin | One section: grep, AST search, full-text, semantic search, RAG as one pattern, not mandatory. Nothing on who decides when to retrieve, or on retrieved items being outdated or wrong. |
| Memory and persistence | 11, 23, 31, 39 | Thin | 11 has context vs memory cards; 23 says "the list is the memory"; 31 says the model has no goal between requests. No history vs summary vs stored notes vs external store vs retrieval, no stale-memory caveat, no months-later example. |
| Markdown | 20 (as "markdown fences") | Absent | Never explained as a format, never connected to instructions or skills. |
| Tools and MCP | 4, 21, 22, 26, 27, 30 | Adequate | Tools as functions (21, 22, 26), connectors and credentials (27), protocol rationale and trust caveats (30). The 27/30 duplication is finding F11. |
| Skills and plugins | None | Absent | A source search finds only the ordinary English word "skill" on slide 16 and no occurrence of plugin, SKILL.md, discovery or progressive disclosure. |
| Agent harness responsibilities | 3, 9, 21, 23, 24, 25, 29 | Mostly adequate | See 8.5. Validation of arguments, retries and the infallibility caveat are thin. |
| Subagents and orchestration | 13 | Adequate | Coordinator, bounded workers, limited context and tools. Not linked to memory or skills. |
| Ground-up Python demo | 15 to 25 | Thin for this review | Objective, call, parse, allow-list, tool call, result and loop are present. System role, skills, memory retrieval, persistence and human approval in the script are absent; approval is only added on 25. |

Ordering and duplication notes:
- Context and memory arrive on slide 11, early enough; the explanation that weights stay fixed arrives on slide 31, twenty slides later. The fact is present, the connection is not.
- "The list is the memory" (build.html:285) uses "memory" for conversation history, while slide 11 defines memory as information kept for later outside the immediate request. These are different mechanisms and the wording currently merges them.
- The harness is spread across 3, 9, 24, 25 and 29. That is a strength; it needs cross-references, not another explanation.
- The tool/protocol material is already doubled on 27 and 30; do not add skills as a third repetition.

### 8.2 Context does not change the model's weights

The guide states the underlying fact, but late and narrowly. `local.html` slide 31 says the numbers stay fixed, that inference passes a request through the procedure, and that "the file is not learning from your conversation; the numbers that answer you are the ones that were saved." Slide 34 then shows an actual weight change (quantization). What is missing is the explicit contrast: an instruction, a memory, a retrieved document or a skill changes what is supplied to the model in this call; it does not change the weights.

Where it should land:
1. Slide 11, after the context and memory cards, one sentence plus a forward link to slide 31. Suggested copy: "Everything on this slide changes what the model sees in one call. None of it changes the model file. That difference matters for memory, retrieval and skills."
2. Slide 31, one back-reference. Suggested copy: "This is why a memory, a retrieved document or a set of instructions can change an answer without changing the model."
3. Slide 34, one line contrasting the two: quantization changes the numbers in the file; context, memory and skills change only what is supplied.

Do not put the full explanation on slide 11. The inference mechanics belong where they are, on 31 to 34; slide 11 only needs the claim and the link.

### 8.3 Memory as a mechanism

Slide 11 is not enough. It gives two cards (context and memory), one retrieval paragraph and a caching caution. It does not teach the mechanisms the review lists: keeping conversation history, summarising earlier turns, persisting notes or structured data, storing records in an external database, retrieving relevant items at the start of a new task, and combining these. It also does not say that the surrounding application chooses what to supply. The only concrete example is sending fewer documents.

Slide 23 then says the message list is the memory, which is true only for one call sequence. A reader can leave with the impression that a chat history is persistent memory and that the model somehow retains it.

Proposed change, no new slide:
- Expand slide 11 with a subsection, "How an application remembers". Give the six mechanisms in plain language, state that the application or harness decides what history, notes or retrieved items enter the next request, and add the months-later Downloads-folder example: the decisions made in the earlier session must have been written somewhere and later retrieved into the message list; nothing in the model carries them.
- Add a warning callout: persistence is not truth. A stored note can be stale, incomplete, irrelevant or wrong, and a summary can lose the detail that mattered. Memory retrieval is a guess about relevance.
- On slide 23, change "The list is the memory" to "The list is the conversation history: the only memory the model has within this run." Add one sentence that persistent memory for later sessions is a separate mechanism, covered on slide 11.
- Keep the distinction table in view: current context, conversation history, persistent memory, retrieval system, model weights. This can be a compact table on slide 11 or 23, not a new slide.

### 8.4 Skills

The guide has none of this today. Nothing covers a skill as reusable instructions plus optional scripts and references, SKILL.md, metadata, discovery by folder or filename or text search, progressive disclosure, or the point that a skill needs no new model, agent or tool.

Smallest home: a subsection on slide 30, after the protocol argument, titled "A skill is instructions, not a new agent". Slide 30 already ends the Build track with "nothing in the loop changed" and compares reusable assets; a skill is the instruction-side counterpart to the tool-side connector. Slide 27 is the wrong home: its subject is network calls and credentials, which a skill does not need. Slide 29 is safeguards, and slide 14 is already overloaded.

What the subsection should contain, in this order:
1. Definition: a skill is a reusable package of instructions, procedures and optional supporting resources. It changes how an existing agent approaches a class of task.
2. Form: usually Markdown because it is plain text that people and models both read; a SKILL.md with a name, a short description and the instructions; optional scripts and reference files beside it.
3. Discovery: the agent's harness looks in a folder, follows a filename or folder convention such as `skills/<name>/SKILL.md`, or searches the text with a tool like grep. A brief inclusion, not a search tutorial.
4. Loading: only the name and description are read first; the full instructions and files load when the task makes them relevant. That is progressive disclosure, and it exists to save context. Connect explicitly to slide 11: context is a limited supply.
5. No new machinery: a skill adds no model, no agent and no tool. It is text supplied in context. If it includes a script, that script is a tool-like resource the harness still has to permit and run.
6. Contrast: a skill provides reusable task knowledge; an agent is the system that pursues an objective. Skills do not replace agents, and the guide should not say they do. Name vendor variation in one sentence: some products call these plugins, commands or custom instructions; the mechanism is the same family of ideas.

A suggested opening sentence: "A skill is not a smaller agent. It is a folder of instructions, and optional files, that an existing agent can find and load when a task calls for it." Add a warning linking to slide 29: instructions from a skill you did not write are still untrusted input, and a skill that ships scripts asks you to trust code.

New slide option, stated plainly: inserting a dedicated skills slide after slide 30 makes it slide 31. That is 42 slides (00 to 41); the local track shifts from 31 to 39 to 32 to 40; the map shifts from 40 to 41; every `data-slide`, `DECK_SLIDES` key, `phaseForSlide` key, map-graph node and prose mention from 31 onward changes; every deep link to those slides breaks. The 15 to 23 lesson map and its `script-ref` anchors are unaffected because the insertion is after slide 23. The same is true of any insertion after 23. This audit does not recommend it: the subsection on 30 carries the argument and the guide already has a rule against adding complexity without a reason.

### 8.5 Harness responsibilities

Map the review's list against what exists:

| Responsibility | Slides | Status |
|---|---|---|
| Preparing context | 3, 11, 24 (indirect) | Covered, but context is only "your instructions plus relevant project or folder information" (3); it does not name memory, skills or retrieved items yet |
| Calling the model | 3, 18, 24 | Covered |
| Parsing and interpreting output | 20, 24 | Covered |
| Recognising proposed tool calls | 21, 24 | Covered |
| Validating tool names | 21, 24 | Covered |
| Validating arguments | 22 (warning only), 24 (table), 25 (table) | Thin: no argument or path check in the shown code (F8) |
| Enforcing permissions and policies | 4, 8, 22, 29 | Covered |
| Dispatching tools | 3, 24 | Covered |
| Collecting tool results | 23, 24 | Covered |
| Managing state and the loop | 3, 11, 24 | Covered |
| Failures, retries and termination | 10, 24, 29 | Thin: cap and recovery are explained; retry is not in the demo and 24 crashes on unparseable output (F4, F8) |
| Requesting human approval | 8, 25, 29 | Covered |
| Control boundary, not an infallible guardian | 29 partially | Absent as a direct statement |

What to add, without re-explaining the loop:
- On slide 3, one sentence that the harness is the control boundary between a model's proposal and anything real happening. Suggested copy: "The harness is where a proposal becomes an action, or does not. That makes it the control boundary, not a guarantee of correctness."
- On slide 29, one clause that these layers are code and settings made by people; a harness can have bugs, a policy can be incomplete, and a sandbox limits damage rather than proving safety.
- The argument-validation gap is best fixed in code on slide 22 (F8) and cross-referenced from 24, not explained a fourth time.

### 8.6 The ground-up demonstration

The current demo builds print, a for loop, a model call, the text-only point, JSON parsing, the allow-list, the mock tool, result return and the loop (16 to 24). That order is deliberate and should not be reordered to the review's "call, loop, tools, skills, memory, validation" sequence.

The review's ten-step picture is mostly visible by slide 25 except instructions and skills, persistent memory retrieval and persistence, and the argument checks. Do not add these to slide 15 or 24: that would invalidate the line references, the `blk-*` map and the fixed overview-first design, and it would bury the loop.

Instead, on slide 25, add a short "What the next version would add" box, clearly labelled as not yet in the script:
- Load a skill's instructions and a retrieved memory into the message list before the first request. The loop and tools do not change.
- Save one note or decision after the loop ends, so the next session can retrieve it.
- Add the argument and path checks to the tools, and a try/except around the parse.

That gives the reader the full relationship picture at the point where the case study and the loop meet, without pretending it is already built. It also complements the F8 fix.

### 8.7 Dependency-aware concept proposal

Separate from Batches A to E. Order matters; each item depends on the one before where noted.

| Order | Change | Slides / files | Why here | Depends on |
|---|---|---|---|---|
| 1 | "What is supplied" sentence, memory mechanisms subsection, stale-memory warning, weights cross-reference | Slide 11, atlas.data.js | Entry point for context; everything else links back to it | None |
| 2 | Role table: system, user, assistant, tool; fix "list is the memory"; distinguish history from persistent memory | Slide 23, build.data.js | The loop lesson is where the message list becomes concrete | 1 |
| 3 | Back-reference that context does not change weights; quantization contrast | Slides 31 and 34, local.data.js | The fixed-weights proof already lives here; add the link, not a new explanation | 1 |
| 4 | Harness boundary sentence and fallibility clause | Slides 3 and 29, data | Completes the harness map without repeating slides 21 and 24 | None, but reads best after 2 |
| 5 | Skills subsection: definition, markdown and SKILL.md, discovery, progressive disclosure, no new model, skill vs agent, trust warning | Slide 30, build.data.js; forward link from slide 11 | End of Build track, after tools and protocol, before the local track | 1 |
| 6 | "What the next version would add" box, labelled not built | Slide 25, build.data.js | Connects skills and memory to the demo without touching the script | 1, 5 |
| 7 | Optional cross-reference that workers receive limited context and tools | Slide 13, atlas.data.js | Ties orchestration to the same context idea | 1 |

No new slide in this proposal. No track order change, no new track, no renumber, no new `data-go` targets except ordinary cross-links. If the owner later decides skills need their own slide, the only slot that does not disturb the 15 to 23 lesson map is after slide 30, with the full renumber of 31 to 40 described in 8.4; budget for that work explicitly rather than sliding it in.

### 8.8 Where I disagree with the review, and what I would not add

1. **The ten-step architecture is a role model, not a universal product diagram.** Hosted products hide context assembly, memory retrieval and even tool dispatch; some APIs let the model emit structured tool calls that the provider parses; some "memory" is retrieval over past chats; skills are a convention in some ecosystems, not a standard across all of them. Present the steps as responsibilities of the surrounding software, with one line that products combine them, hide them or name them differently. This matches slide 0's terminology contract and the review's own caution against one universal architecture.
2. **Skip the filtration analogy.** Slide 33's worked arithmetic and slide 3's "model proposes, harness checks" already carry the mechanism. A filter metaphor invites the very reduction the review warns against: one matrix multiplication is not inference, and a filter suggests a passive mechanical process. If used at all, use it once with an explicit "this is only an analogy" and keep the actual arithmetic in front.
3. **Do not add skills as a third repetition of the tools material or as an agent replacement story.** Slide 27/30 already duplicate protocol; skills should be a contrast, not a new category of magic. Say plainly that a skill is text supplied in context, that it does not replace tools or agents, and that it can contain scripts whose trust still has to be earned (slides 29 and 30).
4. **Do not reorder the Build track or grow the slide 15 script.** The review's suggested order (call, loop, tools, skills, memory, validation) contradicts the owner-decided overview-first sequence and would break the line references and the lesson map. Add the extra mechanisms as "next version" notes on slide 25 and as concepts on slides 11 and 30.
5. **Do not turn slide 11 into a survey of vendor memory features.** The reader needs mechanisms and the application's role, not which product has a memory toggle. One sentence on vendor variation is enough.
6. **Do not claim that memory is uniform, automatic or shared across products.** The review itself says not to; the audit agrees and the slide copy should say "the application decides" in those words, because that is the misconception beginners bring.
7. **Do not adopt a single skills file format as a standard.** Name `SKILL.md` as a common convention in some agent environments and keep the underlying definition broader: instructions, optional scripts and references, discovered from a place the agent can read.

Items that already do their job and should not be expanded for this review: slide 2's model boundary (apart from F10), slide 4's tools, slide 5's inspection, slide 9's execution and verification, slide 13's delegation, slide 21's allow-list, and slides 31 to 34's inference and weight explanation. They need cross-references, not more paragraphs.
