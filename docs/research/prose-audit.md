# Prose and structure audit

Scope: all 41 slides of "Your AI subscription can do more" (atlas 00-14, build 15-30,
local 31-39, map 40). Lens: prose craft and structure only. Reader confusion, undefined
jargon and the already-known author-voice leaks belong to `docs/research/newcomer-audit.md`
(not present in this worktree) and are not repeated here.

Method: read every slide in `src/content/*.html`, built once with `python tools/build.py`,
and compared rendered word counts (including code hints) against the deck. Median is 432
words, mean 410. Slide 03 is already being restructured in another worktree (label removed,
trailing paragraphs folded into the exposition). It is listed once as known and not counted
towards the review load.

Priority: P0 = slop or a self-restating slide the owner would reject. P1 = weak, wordy or
structurally muddled. P2 = nit. Each finding proposes one small edit, not a rewrite. Suggested
copy uses short declarative sentences, no hype, no exclamation and no em dashes.

---

## P0

### Slide 03 (KNOWN, restructure in progress)
- Quote: `<b>A useful mental model:</b> the model proposes; the harness checks and runs permitted operations; tools interact with the outside world. Together, these parts make up the agent.`
- Class: label-callout slop plus self-restating tail (summary callout followed by three paragraphs).
- Why: the label is the exact phrase the owner flagged, and the three trailing paragraphs restate exposition the head never carried.
- Drop-in (label only, for the smaller diff): start the callout with `The model proposes. The harness checks and runs permitted operations. Tools act on the world.` and remove the trailing three paragraphs (already handled in the other worktree).

### Slide 14
- Quote: `<b>The point of this guide:</b> give you a mental model that lets you make your own decisions.`
- Class: "The point of this guide" label-callout, "mental model" slop.
- Why: the same label-plus-summary form as slide 03, and it closes a slide that already ended its teaching with a four-step experiment; the callout, the label and the "Next: slide 15..." line are three closing moves.
- Drop-in: `Start small. Add complexity when a real limitation gives you a reason. You now have enough to judge each option on the terms that matter to you.` (delete the label and the "Next" line; the step rows already point forward).

### Slide 19
- Quote: `<h3>The mental model to keep</h3>` and the closing callout `<b>A confident sentence is not evidence.</b> "I have moved the file" is a sentence like any other. The only evidence is checking the folder. This is why the case study has a verification step that is separate from the model.`
- Class: label-callout slop; final callout restates the table row and the lead.
- Why: the table row "A claim in the past tense" already says verification is what is needed, so the slide ends by repeating its own table; the heading is the flagged "mental model" habit again.
- Drop-in: delete the heading and make the first line the callout body (`The model proposes. Your program decides. Your program acts.`), and shorten the warning to `A confident sentence is not evidence. Check the folder.`

### Slide 39
- Quote: subtitle `Neither is automatically right.`; lead `Both arrangements are legitimate, and each takes something back in return.`; closing callout `Neither is automatically right. Convenience has a price, and control has a cost.`
- Class: self-restating tail; subtitle, lead and closing callout make the same point three times.
- Why: 665 words, and the last three blocks (paragraph, callout, "Slide 40 draws the whole map.") all close the slide again.
- Drop-in callout: `Convenience has a price, and control has a cost. Use the estimates on these slides with your own hardware and your own tasks. The choice stays with you.` (drop the first sentence; keep the "Slide 40" line only if a nav cue is wanted).

---

## P1

### Structure and tails

- **Slide 00** (805 words, 1.9x median). Quote: `The opening slides are deliberately a little denser: they establish the map so later details have somewhere to attach.` Class: writer-facing meta about pacing, plus a very heavy tail (criteria, paragraph, two-col notes, final callout). Why: it explains the deck's design instead of telling the reader something; the "Our guiding question" callout is a fourth closing block. Drop-in: `You do not need to memorize every term. Each concept is linked to the others, and the running example will show why the pieces become necessary.` Move the guiding-question callout next to the lead.
- **Slide 02**. Quote: `<h2>Why that matters</h2>` ... `That brings us to the agent system and the harness that runs its workflow.` Class: transition teaser as tail. Why: the final heading and paragraph exist only to announce slide 03, after the warning callout already closed the point. Drop-in: delete the heading and paragraph; the subtitle already says the model has no access.
- **Slide 05**. Quote: `<b>Why context matters:</b> the model can only reason from information it receives.` Class: label-callout. Why: "Why context matters" is a label the sentence below does not need. Drop-in: delete the bold label and keep the two sentences, or start `The model can only reason from information it receives.`
- **Slide 09**. Quote: `Verification means inspecting the resulting folder or checking tool results, not just asking the model whether it thinks the job succeeded.` Class: the slide's promised idea arrives only in the final paragraph. Why: the title promises verification and the subtitle names it, yet the definition sits after the outcome callout; also `is often described as` hedges the control-loop line. Drop-in: move that verification sentence directly after the lead, and replace the hedge with `A harness is a control loop: it keeps coordinating model responses and tool results until the task reaches a stopping condition.`
- **Slide 16** (498 words). Quote: criteria block (`01 Predict the output...`) followed by `<h2>Before you type it: Python on Windows</h2>`. Class: second ending. Why: the criteria read as the slide's close, then a separate practical section runs after them. Drop-in: move the Windows paragraphs above the criteria; no copy change needed.
- **Slide 18** (564 words). Quote: `<h2>What you are actually renting</h2>` placed after three stacked callouts and immediately before the closing criteria. Class: tail-heavy, two endings. Why: the slide closes three times (callouts, data section, criteria) and the "what you are actually renting" point is the one that should sit earlier. Drop-in: move that heading and paragraph above `Where these come from`, leaving the criteria last.
- **Slide 21**. Quote: `<h3>The allow-list is the point</h3>` and the final two callouts (`This is what "tool calling" means...`, `When the model asks for something you never defined...`). Class: label heading plus two closing callouts. Why: the heading names the concept and then the paragraph explains it; the warning arrives after the lesson has already closed. Drop-in heading: `An allow-list limits what the model can request.` Move the warning beside the allow-list code.
- **Slide 23** (452 words). Quote: `The roles above are labels for the same list.` and the final callout `Why feeding results back is worth the extra request: the model can see that a move failed because the destination existed, and choose a different name.` Class: filler sentence restating the table; closing callout restates the lead. Why: the lead already says the loop "can recover from its own mistakes"; the callout says it again with an example and adds a fourth closing block. Drop-in: delete the sentence after the table; delete the closing callout or fold `the model can see that a move failed because the destination existed` into the lead.
- **Slide 25** (504 words). Quote: callout `Every box has a function behind it...` then two-col `WHAT YOU NOW HAVE / WHAT A PRODUCT ADDS` then callout `What the next version would add`. Class: three closing moves; the last callout repeats the table and the mini-cards. Why: persistence, checks and memory are already in the mapping table and the product card above it. Drop-in: delete the `What the next version would add` callout; if skills and memory need a mention, add one clause to the `WHAT A PRODUCT ADDS` card: `plus skills and memory that load before the first request`.
- **Slide 28**. Quote: `A common surprise:` warning placed after the `It is reasonable to decide differently` good callout, then a muted footer. Class: two closing callouts, one after the slide already concluded. Why: the tail has callout, callout, footer with no exposition between. Drop-in: swap the two callouts so the warning sits before the closing good callout, and change `it is worth being able to say it out loud` to `you should be able to say what you are sending`.
- **Slide 29** (523 words). Quote: `...and any intermediary is another party in the data path, so it is worth knowing what it logs.` and the warning `Layered defence means no single layer is trusted alone.` placed before the criteria. Class: filler "worth", and a summary callout stacked after the table that already listed each layer's limits. Why: the six-row table already demonstrates the point, so the warning is a fourth close. Drop-in: `...and any intermediary is another party in the data path; know what it logs.` Replace the warning with nothing, or move its one new idea (`A human can approve the wrong thing at the end of a long day.`) into the table's last row.
- **Slide 30** (615 words, longest in build). Quote: after the callout `Nothing in the loop changed.` the slide continues with `<h2>A skill is instructions, not a new agent</h2>` and ends `From here the guide continues with what a model is made of (the local models track) and with the case study's sections on context, memory, providers and delegation.` Class: closing callout mid-slide, then a second topic, then a signpost tail. Why: the heading announces the slide is over, then five paragraphs and a warning follow; the last sentence is a table of contents, not teaching. Drop-in: move `Nothing in the loop changed.` to the end of the slide (after the skill warning) and delete the final signpost paragraph.
- **Slide 33**. Quote: `<b>Why this matters for the next slide:</b> ... That is the subject of quantization.` Class: label-callout used as a trailer. Why: it teaches via the next slide instead of stating the consequence here. Drop-in: `Storing those numbers in fewer bits changes both the size of the file and how fast it can be read. That is quantization.`
- **Slide 38**. Quote: `When a voice assistant gives a wrong answer, figure out which stage failed before changing models.` Class: repeated idea from slide 36. Why: slide 36 already ends its callout with `When a result disappoints, name the stage.` The two slides teach the same diagnostic habit. Drop-in: `If a voice answer is wrong, check which stage failed: the speech-to-text, the model, or the voice.` Keep it only if it replaces a cross-reference; otherwise delete the paragraph.

### Repetition across slides

- **"function with a name, an input and a result"** appears as a tool definition on slides 21, 22, 24 (implied), 27 (lead hint and closing callout) and 30 (closing callout): `A mock tool, a real filesystem tool, a command-line tool, a connector with a token: each is a function with a name, an input and a result.` Class: verbatim closing callout reused. Why: slides 22, 27 and 30 close on the same sentence with only the noun list changed; the reader has been told this three times. Drop-in for slide 30: delete the callout and rely on the slide 27 version (`The shape is unchanged.`), or reduce to `The loop from slide 24 runs whichever tool is in the list.`
- **"the model proposes; X decides; Y acts"** appears on 03, 09, 19 (`The model proposes. Your program decides. Your program acts.`) and 26 (`the model still proposes, a harness still decides, and something still acts`). Class: the same maxim restated. Why: 19 and 26 each present it as the takeaway; keep it on 19 and cross-reference on 26. Drop-in for 26: `The model still proposes and the harness still decides. Computer use changes what the harness can call, not who decides.`
- **Model, agent, harness definitions** are given in full on slide 00 (three-col plus the terminology contract) and again on slide 31 (`Model, harness, agent` three-col plus `These are the working definitions used throughout this guide.`). Class: duplicated teaching block. Why: slide 31 was written later and re-teaches the contract; 531 words partly because of it. Drop-in: delete the sentence `These are the working definitions used throughout this guide.` and replace the three-col with `The definitions from slide 00 still apply when the model runs on your own computer.` (or keep the cards and cut the 31 sentence; one of the two blocks should go).
- **Context and memory**: slide 23's callout (`When people talk about context and context windows, this is what they mean.`) and slide 11's whole second half. Class: re-teaching. Why: slide 23 needs the local point (the message list is the context) and already points to 11 for memory; the "context windows" aside is the one that belongs only on 11. Drop-in for 23: delete that sentence from the callout, keep `Slide 11 covers how that works.`
- **Same closing move, three slides**: slide 22 `Same interface, different body.`, slide 27 `The shape is unchanged.`, slide 30 `Nothing in the loop changed.` Class: structural repetition (callout good as final beat). Why: a recurring closing gesture starts to read as a template. Drop-in: keep it once (slide 24 or 27) and let the others end on new material, as in the 30 proposal above.
- **Slides 18 and 28**: 18's `What you are actually renting` and 28's `Every boundary is a decision` both explain that prompts leave the machine. Class: overlap. Why: 28 is the dedicated data-boundary slide and 18 already says the trade in one paragraph with a forward reference; the duplication is acceptable, but 28's `it is worth being able to say it out loud` is the weaker version. No rewrite beyond the 28 trim above.
- **Slides 20 and 21**: 20's `The pattern: a small fixed set of fields, values you can validate, and a failure path.` and 21's `Three checks before anything runs.` Class: near-identical pattern summary. Why: both name the same three-part validation shape a slide apart. Drop-in for 21's mini-card: `Whether it exists, is valid, is allowed. The three checks from slide 20, applied to the action name.`

### Labels used as headings (slop family)

- **Slide 17**: `The habit to build:` heading. Class: label-callout. Why: the sentence after it is the advice; the label adds nothing. Drop-in: delete the label and keep `When you read code, look at the indentation first.`
- **Slide 18**: `<h3>The shape is the same everywhere</h3>` is fine (it is a claim), but `Where these come from` is a bare label. Class: label heading. Why: it introduces setup code; the heading names no idea. Drop-in: `The setup lines` or no heading.
- **Slide 26**: `The practical point:` and `The honest caveat`. Class: two labelled asides closing the slide. Why: "The practical point" announces a takeaway instead of stating it; "The honest caveat" is writerly framing for a normal limitation. Drop-in: `If you learn the loop once, a product's next interface does not make you start again.` and replace the heading with `Computer use changes the input, not the loop`.
- **Slide 32**: `Two qualifications are worth keeping.` Class: filler "worth", writer addressing the reader about the structure. Why: the sentence announces two clauses rather than stating them. Drop-in: `Two qualifications apply. First, a license travels with the file...`

### Hedging and filler

- **Slide 09**: `This is why the harness is often described as a control loop.` (covered in the slide 09 entry above).
- **Slide 26**: `Some people find the command line faster and more predictable for repetitive work, and they are right about the repetitive part.` Class: stacked qualification that talks about the reader's agreement instead of making the point. Why: it concedes and then re-asserts in the same sentence. Drop-in: `For repetitive work, a command line is faster and more predictable.`
- **Slide 11**: `Reusing stable prompt prefixes may also help inference caching when the provider supports it.` Class: double hedge (`may`, `also`, `when...supports`). Why: the sentence commits to nothing. Drop-in: `A stable prompt prefix can be cached by some providers, which lowers cost on repeated calls.` Keep the "some providers" qualifier; remove `may also help`.
- **Slide 32**: `Change a single weight and the output usually shifts by a very small amount.` Class: hedge plus vague intensifier. Drop-in: `A change to one weight shifts the output slightly.`
- **Slide 34**: `the model applies billions of them, layer after layer, and the errors accumulate. The result is not a broken model but a slightly different one` (fine), then `A lower-bit file is a trade-off, not free compression.` Class: closing sentence restates the heading and subtitle. Why: `The trade, and why it is not free` already says it. Drop-in: delete the final sentence of the paragraph.
- **Slide 39**: `Some points are easy to miss.` Class: filler opener. Why: the three points that follow are missing from the cards above and do not need a preamble. Drop-in: delete the sentence and start `A local model does not improve itself while you sleep;`
- **Slide 26**: `rm -rf is one typo from a bad afternoon` Class: cute understatement for a destructive command in a beginner guide. Why: tone reads as a joke where the contract asks for the consequence. Drop-in: `rm -rf deletes files with no confirmation, and an agent that can run commands can make that mistake.`
- **Slide 10**: `A useful system is not one where nothing goes wrong. It is one that notices, explains, and recovers safely.` Class: aphorism as subtitle. Borderline; it is tight and matches the voice. No change.

---

## P2

- **Slide 00**: `Our guiding question:` label on the last callout. The question is good; the label is fine, but it should not be the last block (see P1).
- **Slide 04**: `<h2>A tool is an interface, not magic</h2>`. "Not magic" leans on a negation cliché; the manifesto uses the same phrase, so acceptable. No change.
- **Slide 08**: `<b>Important:</b> instructions in a document are file contents...`. Drop-in: delete `Important:` and start `Instructions in a document are file contents, not new authority for the application.`
- **Slide 10**: `<b>Beginner rule:</b>` label. Drop-in: delete the label; the sentence stands.
- **Slide 13**: `The point is to understand how the same task graph could be divided if the workload were large enough.` Drop-in: `Twelve files do not need a swarm. The same task graph divides the same way if the workload grows.`
- **Slide 15**: `If the shape already looks familiar, that is the intended effect.` Class: writer-facing ("intended effect"). Drop-in: `If the shape already looks familiar, you have the main idea: a program with a loop in it, and the loop asks a language model what to do next.`
- **Slide 16**: `That is the whole skill, and it is enough to understand everything that follows.` Drop-in: `Read one line at a time and predict what it does. That is enough to follow this track.`
- **Slide 19**: `This is the slide that prevents most beginner disappointment.` Class: slide-meta, writer's voice. Drop-in: `Most beginner disappointment comes from one misunderstanding, and this slide removes it.` (or delete).
- **Slide 20**: `<b>The pattern:</b> a small fixed set of fields...`. Drop-in: delete the label.
- **Slide 22**: the callout `The real version is where the rules live...` re-lists the three checks the code hints just marked `New:`. Drop-in: shorten to `These checks belong in the tool, not in the prompt. A prompt is a request to the model; the tool is where the answer is enforced.`
- **Slide 24**: `You have now written an agent harness.` Slight overclaim (mock tools, no validation), but the next table corrects it. No change.
- **Slide 26**: `It is convenient, not a requirement, and nothing in this guide needs it.` is fine.
- **Slide 29**: subtitle `...and a human at the door.` and step 6 `Put a human at the door`. Mixed metaphor kept from the manifesto, acceptable. The subtitle is 35 words; consider shortening to the six layer names.
- **Slide 35**: `This is the comparison worth remembering:` Drop-in: `A smaller model that fits comfortably can answer faster and more predictably than a larger one that is constantly moving data to and from disk.` (delete the lead-in).
- **Slide 37**: final callout `If a preview appears during generation...` is a minor aside in the closing position. Drop-in: move it above the comparison table or delete; the wait-time point is already in `Time profile`.
- **Slide 40**: `That was the point of the page. If you can now say what you are buying... the page has done its job.` Class: self-referential close. Drop-in: delete `That was the point of the page.` and `the page has done its job` -> `If you can now say what you are buying, what you are connecting, what you are paying for, and what you are sending, you have what this guide was for.`
- **Deck-wide**: "worth" as a filler opener appears on 14 (table), 28, 29 (twice), 32, 35. Several are load-bearing ("worth investigating"); trim the rest.

---

## Length and balance

Rendered words per slide (built `dist/agenting.html`, includes code hints and labels; the
code-heavy build slides are inflated by hint text). Deck median 432, mean 410.

| Slide | Words | Note |
|---|---|---|
| 00 | 805 | longest slide in the deck, four closing blocks |
| 15 | 687 | inflated by code hints; also two closing callouts |
| 39 | 665 | three restatements of "neither is automatically right" |
| 30 | 615 | skill section added after the closing callout |
| 26 | 571 | two labelled asides in the tail |
| 18 | 564 | criteria placed after a new section |
| 31 | 531 | re-teaches the model/agent/harness contract from slide 00 |
| 40 | 525 | index slide, counts markers and link labels; not a concern |
| 22 | 524 | warning restates code hints |
| 29 | 523 | table plus two stacked callouts plus criteria |
| 25 | 504 | three closing moves |
| 16 | 498 | second ending after criteria |
| 11 | 475 | two adjacent callouts on persistence, unclear final sentence |
| 23 | 452 | filler sentence plus restating callout |

Slides 03 (332) and 33 (432) are not long; their problem is the shape of the tail, not size.
Slides 15 and 40 are above median for structural reasons (code hints, link labels), not prose
inflation, and are not flagged for length.

---

## Read and clean

No P0 or P1 findings on slides 01, 04, 06, 07, 08, 10, 12, 15, 20, 24, 34, 36, 37 and 40;
P2 notes above apply where listed. Findings were found on 00, 02, 03, 05, 09, 11, 13, 14, 16,
17, 18, 19, 21, 22, 23, 25, 26, 28, 29, 30, 31, 32, 33, 35, 38 and 39.

Deck-level patterns:
- The label-callout habit (`<b>Label:</b> sentence`) is spread across slides 03, 05, 08, 10, 17,
  18, 20, 26, 28, 29, 33. It is mild where the label names the content and slop where it names
  the takeaway. The takeaway labels are 03, 14, 17, 19, 26, 33.
- Closing callouts are the default ending: 22, 23, 24, 26, 27, 28, 30, 32, 39, 40. That is not
  wrong by itself, but when the callout restates the subtitle, the lead or the table above it,
  the slide explains itself at the end. The clearest cases are 03, 19, 23, 32 and 39.
- Hedging is lighter than expected for a guide that states uncertainty honestly. Only slides
  11 and 26 stack two qualifiers in one sentence; the rest is legitimate "may" and "when the
  provider supports it".
- No AI-slop vocabulary from the banned list appears anywhere in the guide: no "unlock",
  "delve", "seamless", "robust", "leverage", "empower", "game changer", "in today's world",
  "the key takeaway" or "in conclusion". The slop that is present is structural (labels,
  closing summaries, repeated maxims), not vocabulary.
