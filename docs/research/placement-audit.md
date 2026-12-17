# Placement audit: "agents are not defined by their interface"
Superseded 2026-12-17: slide 00 now carries the seven-card interface strip with six embedded screenshots, and slides 25 and 26 have been reworded. This file is kept as the historical record of the analysis before that strip; see `docs/DECISIONS.md` and `docs/research/curriculum-audit.md`.
Date: 2026-12-17. Read-only audit of `src/content/*.html`, `tracks.js`, `*.data.js`, `src/js/*`, `EDITORIAL.md`, `docs/DECISIONS.md`, `docs/STATE.md`. Proposal under review: State.md open work, "third external review, 'make agents recognisable before defining them'". Slide numbers are absolute.

## 1. What already communicates the idea
- **Slide 00** already defines the agent before any product. Callout `id="agent-definition"`: "For this guide, an AI agent is a software system given an objective that uses a model to help choose what to do, uses tools to act on its environment, observes the results, and decides what to do next." It also holds the `MODEL / AGENT / HARNESS` three-col and "Our terminology contract" (line 15). It opens on the problem, not on interfaces.
- **Slide 01** has no definition. Kicker "THE RUNNING EXAMPLE · THE REQUEST"; the request is put to "the application" ("What you ask the application to do"), never to a product.
- **Slide 03** draws the system boundary: subtitle "The agent is the overall system; the harness manages its model interactions, tools, state, and execution"; closes "The harness is not synonymous with the agent, and it is not the model ... This is why two applications using the same model can behave very differently."
- **Atlas 14 table** ("Options worth investigating") is a purchase chooser by experience, not an interface taxonomy: "A packaged desktop experience | ChatGPT desktop and similar provider apps", "A provider-led coding workflow | Claude Code, Codex", plus OpenCode, Pi, Hermes/OpenClaw/OpenHands. It names 3 of the reviewer's 8 products (no Cursor, Copilot, Replit), sits after the definition, and its lead already says "read the left column, which is the part that stays true, and treat the middle column as a snapshot."
- **Does anything say an agent is not its interface?** Not in those words. Nearest: slide 25 "WHAT A PRODUCT ADDS | Not a different idea ... a desktop interface"; slide 26 "the fundamentals do not expire when a product changes its interface"; slide 14 "The names below are examples of a kind of thing." Slide 03's "harness is not the agent" is a different distinction.

## 2. Does the guide privilege terminal / command-line agents?
Partly, by accumulation rather than by a claim.
- The build track's only surface is a console: slide 15 "This is the finished script" (a file with `os.environ`), slide 16 "To run a file yourself you need Python installed", slide 25's human gate is `input("apply? (y/n) ")`.
- **Slide 26** is the lean: subtitle "A command-line program is the same operation you click through in a window. For a model, that is the natural interface"; callout "Why a model ends up at the command line" argues "A command line is the thinnest interface of that kind that already exists." "natural interface" over-claims what the paragraph supports.
- "command-line" recurs as a canonical tool kind: slide 22 "a mock, a real one, a command-line wrapper, or a published connector," repeated on slides 27 and 30.
- Counterweights: slide 26 "It is not that the command line is better than your mouse. It is that a mouse is not something text can hold"; slide 0 roadblock "You do not need a terminal for every first experiment. Many applications provide a desktop interface." Slide 25 listing "a desktop interface" under "A PRODUCT ADDS" is the one place the GUI reads as an add-on to a console core.

## 3. Functionality vs chat, autocomplete and AI-assisted editing
- **Chat / no-tools assistance** is separated twice: slide 02 three-col "AUTOMATION | A fixed script", "AI ASSISTANCE | A chatbot suggestion ... does not have tools to change the folder", "AI AGENT | A task-running application"; and slide 19 "The model returns text, not actions" ("the model proposed something" vs "something changed").
- **Autocomplete and AI-assisted editing are never mentioned.** No occurrence of "autocomplete", "completion", "IDE", "VS Code", "Copilot", "Cursor" in `src/`. Nearest is slide 02's chatbot card.

## 4. Placement options and consequences
The deck indexes slides by array position (`01-deck.js`: `slides[n]`, `trackOf(n)`), and every reference is hand-numbered: 41 `data-slide` values, `DECK_NAV` 22 `go` numbers and `phaseForSlide` keys, 41 `"N":` keys in `*.data.js`, 76 `data-go` attributes, 12 `"slide":` entries in `map.graph.js`, and prose ("slide 24", "Slide 18") in `build.html` and `map.html`. Any new slide before 40 is a **global renumber**: 42 slides, 00 to 41, every deep link `#slide-N~anchor` and `#slide-0~agent-definition` broken, README/docs ranges stale. Slides after 40 are the only zero-shift slot, and the map must stay last.

| Option | Shift / breakage | Contract fit |
|---|---|---|
| Before slide 00 | New 00; all 41 shift; full renumber; deep links break | Visual puzzle ahead of "Why this guide exists"; EDITORIAL §2 says "The terminology contract lives in slide 00", so the contract moves. |
| Between 00 and 01 | New 01; 01 to 40 shift; full renumber | Breaks slide 01's "THE RUNNING EXAMPLE · THE REQUEST" and the `phaseForSlide` map (phase 0 = slides 0 to 4, `go` 1); slide 00 promised "the running example will show why the pieces become necessary". |
| After the case study (new 15) | 15 to 40 shift; full renumber; map chips and graph targets move | At a track seam with no track to hold it: `tracks.js` has four, so a fifth label or a home in a code track. Closest fit to EDITORIAL's teaching pattern (familiar thing, then name, then machinery). |
| Start of build track (new 15 before current 15) | Same renumber; slide 16 loses its "Hello world" opening | Weakest: the track's contract is "The whole program, before the pieces" and "Before an agent there is a program"; a no-code slide there contradicts the kicker. |
| **Fold into existing slides** | None | Fits §5 "One idea per slide" if kept to one visual row; tension if eight screenshots land on slide 00. |

## 5. Existing text that would need to change
- Slide 00's definition callout and terminology-contract paragraph; EDITORIAL §2 "The terminology contract lives in slide 00"; slide 00's "The opening slides are deliberately a little denser: they establish the map."
- Slide 02's three cards would duplicate any new chat-vs-agent contrast; "AI ASSISTANCE" is the natural merge point.
- Slide 14's table becomes a second product surface. DECISIONS: "Atlas 14: the product table stays, with a statement above it ... Rejected: moving volatile content into a separate section (invites the drift it claims to prevent)".
- Slide 26's subtitle and "Why a model ends up at the command line" callout would need qualifying, or the two slides argue past each other; slide 25's "WHAT A PRODUCT ADDS ... a desktop interface" reads as interface-as-add-on.
- `tracks.js` and slide 40: any new slide needs a `go`, a `phaseForSlide` entry, a `DECK_NAV` item, a `DECK_SLIDES` key and a chip on the map.

## 6. Editorial risk of product screenshots
- **Hype.** EDITORIAL §2 bans "powerful", "unlock", "revolutionary" and "Enthusiasm, exclamation". Vendor UI chrome and promo banners live in the pixels; cropping and captions must exclude them.
- **No endorsement.** Rule 3 ("No option is presented as the correct one") and rule 8 ("Keep commercial interests visible"), plus slide 14's "not a ranking." A screenshot wall in reading order implies a ranking unless stated; visible plan gating is a dated commercial claim.
- **Dated facts.** Rule 2: "Capabilities, prices and limits are facts with a date on them." The DECISIONS precedent rejected dating the atlas 14 table (a statement preferred), so captions need "as of <date>" or a snapshot statement; §5 requires a qualifier.
- **Mechanical.** `tools/build.py` inlines only CSS, `<link>` and `<script>`; there are no `<img>` tags in `src/` today. STATE.md invariants are "One self-contained HTML page" and "about 270 KB, no dependencies", so screenshots need base64 (weight) or external URLs (breaks self-containment). STATE also bans em-dashes in `src/`, so alt text and captions must use colons or parentheses.
- **Scope.** DECISIONS lists "whether seven examples is more than a contrast needs" as open; eight is more, and rule 6 ("Do not add complexity without a reason") applies.

## Recommendation
Do not add a numbered slide. Satisfy the reviewer's sequence by editing **slide 00** in place: one compact strip of two or three interface archetypes (a desktop app, an editor panel, a terminal) directly above the `agent-definition` callout, with one question line, "What do these have in common?", that the existing definition callout answers. Add the missing contrast (autocomplete / AI-assisted editing) as a fourth mini-card on **slide 02** beside "A chatbot suggestion." Zero renumbering, no broken links, no track config change, no second product surface.
If a dedicated slide is demanded, the least disruptive seam is **after slide 14 (new 15)**, accepting the full renumber and a fifth track label. It must not go before slide 00: the definition and the terminology contract are anchored there and every later track cites them. Two interface archetypes, not eight, and one caption line dated "as of December 2026," keep it inside EDITORIAL rules 2, 3 and 6.
