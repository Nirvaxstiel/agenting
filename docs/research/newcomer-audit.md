# Newcomer read-through audit

Audit of "Your AI Subscription Can Do More" (41 slides, 00 to 40) read as a first-time visitor, with each slide viewed on screen at 1440x900 in Chromium from the built `dist/agenting.html`. Titles, subtitles, leads, cards, callouts, captions, code annotations and the inspector panels (Related, Roadblocks, State) were read as rendered. Source was checked afterwards for exact quotes and for text not visible at the current scroll position.

Ranking:

- **P0**: a newcomer stops or is actively misled.
- **P1**: confusing but recoverable.
- **P2**: polish.

Totals: **4 P0, 12 P1, 22 P2**.

The dominant failure is the one the owner caught on slide 01: copy addressed to the writer or an agent ("start with X, then introduce Y", "keep this task in view") left inside reader-facing text. Beyond that, the guide uses several core terms before defining them, never expands MCP, and closes with one claim that contradicts the Build track.

---

## P0 findings

### P0-1 · Slide 01 · Subtitle

**Quote:** "Start with a job most people understand. Then introduce software concepts only when the job needs them."

**Why it fails:** Two bare imperatives with no addressee. It reads as an editorial instruction about how to sequence the guide, not as a statement to or about the reader. On screen it sits directly under "A familiar task: organize a messy folder", so a newcomer asks who is being told to "start" and who is being told to "introduce" concepts: the reader is not introducing anything. This is the line the owner flagged.

**Replacement:** "A folder you already want sorted, with no software terms until the task needs one."

### P0-2 · Slide 00 · "A chat app: Claude in Slack" card caption

**Quote:** "A chat app: Claude in Slack" / "The prompt is a mention in a team thread. The reply is a checklist of what it did."

**Why it fails:** The caption describes the screenshot as though the reader already knows how Claude is inside Slack. It never says that Claude is an agent connected to the workspace, nor what it can read. A newcomer sees a team chat tool and an AI reply and cannot tell how the two relate. It raises the exact question the owner reported.

**Replacement (caption body only, title unchanged):**
"Claude is an agent you connect to a Slack workspace. It reads the channels you allow, answers when someone mentions it in a thread, and posts a checklist of what it did."

### P0-3 · Slides 00 to 14 · Case bar note (src/content/tracks.js, atlas caseNote)

**Quote:** "Organize 12 example files in Downloads · keep this task in view as concepts appear"

**Why it fails:** "Keep this task in view as concepts appear" is an authoring note to whoever is constructing the slides. It is visible in the case bar on every Understand slide, next to "The running example", where the reader is the one looking at it and has no idea whether it is an instruction to them. It is the same failure mode as P0-1, repeated fifteen times.

**Replacement:** "Organize 12 example files in Downloads · follow this folder from request to verified result"

### P0-4 · Slide 40 · "I AM JUST EXPLORING" card

**Quote:** "The loop you built in slide 24 runs on your machine with no account and no subscription."

**Why it fails:** This contradicts the Build track. The script in slides 15 and 24 sends a request to `https://example-provider.invalid/v1/chat/completions` and reads `API_KEY` from the environment (slide 18: "you pay per call, either metered or through a subscription"). Running with no account and no subscription requires a local model, which slide 39 shows needs a runtime and a downloaded model file. A newcomer who tries the loop as described will get an auth error and think they did something wrong.

**Replacement:** "The loop you built in slide 24 is a complete harness. It needs one model endpoint, local or rented, and nothing else. That is enough to understand what everything else is doing."

---

## P1 findings

### P1-1 · Slide 00 · Terminology callout

**Quote:** "**Our terminology contract:** these are the working definitions used throughout this guide. Other projects may use the words differently. When a term is disputed, we will describe the actual responsibility instead of arguing over the label."

**Why it fails:** "Terminology contract" is the name of the authoring rule in EDITORIAL.md, not something a reader has agreed to. It presents internal editorial policy as reader-facing prose and makes the guide sound like it is talking about its own process.

**Replacement:** "**A note on words:** these are the working definitions used throughout this guide. Other projects may use the words differently. When a term is disputed, this guide describes the actual responsibility instead of arguing over the label."

### P1-2 · Slide 00 · Callout after "What you should get out of it"

**Quote:** "The opening slides are deliberately a little denser: they establish the map so later details have somewhere to attach."

**Why it fails:** "Deliberately" narrates a design decision the authors made about their own deck. The reader does not need to be told the slides were designed dense; they need to know they can keep going without memorising terms.

**Replacement:** "These opening slides are dense because they set out the whole map. You do not need to memorize every term. Each concept is linked to the others, and the running example will show why the pieces become necessary."

### P1-3 · Slide 15 · Subtitle

**Quote:** "Forty-one lines that call a model, run a tool and loop. Read it once for the shape; every slide after this explains one part of it."

**Why it fails:** The second sentence is an instruction about how to read, followed by a roadmap of the track. It is addressed to the reader as a student but talks about the slide sequence as an artifact ("every slide after this explains one part of it"), which is the authoring voice again.

**Replacement:** "Forty-one lines that call a model, run a tool and loop. The shape comes first; every part is then built on its own."

### P1-4 · Slide 15 · "How this track works" callout

**Quote:** Heading "How this track works"; body "Slide 16 begins with print("Hello") and builds upward from there. Each slide takes one part of the script above and shows it alone, in a few lines you can read in one sitting. At slide 24 the whole script comes back, with every line explained and a step-through of one complete run."

**Why it fails:** Third-person description of the slide sequence ("Slide 16 begins", "Each slide takes", "At slide 24 the whole script comes back"). It is a lesson plan about the deck, not something the reader can use as a statement in the moment.

**Replacement:** Heading "What happens next"; body "You start with print("Hello") and add one part of the script at a time, a few lines per slide. At slide 24 the whole script comes back, with every line explained and a step-through of one complete run."

### P1-5 · Slide 25 · Subtitle

**Quote:** "The case study drew these steps as boxes. Here is what does each one in your loop, and what you would add."

**Why it fails:** It refers to "the case study" (a guide-internal name for the Understand track; the left rail calls it "Understand" and the case bar calls it "The running example") and to "these steps" which are not on the screen. "Here is what does each one" is also grammatically off. It reads as an editorial bridge between two sections rather than a statement to the reader.

**Replacement:** "Each step in the folder story is one function in your loop, plus the small addition it still needs."

### P1-6 · Slide 19 · Lead

**Quote:** "This is the slide that prevents most beginner disappointment."

**Why it fails:** Speaking about the slide as a slide ("this is the slide that...") is authoring voice, and "prevents most beginner disappointment" is a claim about the teaching design. A newcomer has no reason to care that this is a slide with a role; they need the point.

**Replacement:** "The reply sounds like work happened. It did not. This is the confusion that causes most beginner disappointment."

### P1-7 · Slides 00 and 03 · "context" used before it is defined

**Quote:** Slide 00 harness card: "The runtime around the model: context, tool dispatch, permissions, state, retries, and the execution loop." Slide 03 lead: "The harness is the runtime machinery that makes the workflow operate: it prepares context, calls the model, interprets structured responses, checks permissions, invokes tools, records results, and decides whether to continue."

**Why it fails:** "Context" is one of the terms the guide explicitly promises to stop confusing (slide 00 objectives list it), yet it appears on the first screen and again as a core harness job long before slide 11 defines it as "what the model can see". A newcomer reading slide 00 or 03 has to carry an unlabelled word for several slides.

**Replacement (slide 00 card):** "The runtime around the model: context (the information sent to the model for one call), tool dispatch, permissions, state, retries, and the execution loop."
**Replacement (slide 03 lead):** "The harness is the runtime machinery that makes the workflow operate: it prepares context (the information the model receives for one call), calls the model, interprets structured responses, checks permissions, invokes tools, records results, and decides whether to continue."

### P1-8 · Slides 11 and 12 · "token" and the auth sense of "token"

**Quote:** Slide 11: "Sending irrelevant information costs tokens and can bury important details." Slide 12: "A token is only useful where its audience, scope, client, and billing terms permit it." and "Do not assume tokens are interchangeable. An ID token identifies a login; an access token authorizes specified access."

**Why it fails:** Two problems, same word. First, the model-text sense of "token" is used on slide 11 and slide 12 ("price of one token") and is not explained until slide 32 ("The tokenizer splits the input into pieces") and slide 33 ("Score the next token"). Second, slide 12 then uses "token" for login credentials in the next paragraph. A newcomer sees the same noun doing two unrelated jobs within one slide and no definition of either.

**Replacement (slide 11):** "Sending irrelevant information costs tokens (the small pieces of text a model reads and writes) and can bury important details."
**Replacement (slide 12):** "A credential is only useful where its audience, scope, client, and billing terms permit it." and "Do not assume one credential works everywhere. An ID token identifies a login; an access token authorizes specified access. Neither is automatically a universal API key."

### P1-9 · Slide 12 · "inference" used before it is defined

**Quote:** "A harness sends an inference request to a model endpoint." Diagram: "Provider / gateway" ... "Inference response".

**Why it fails:** The slide is built on a term that is not explained until slide 31 ("Inference is the other direction"). A newcomer can guess nothing useful from "inference", and the reader has just been told on slide 11 that the model sees only what the harness sends.

**Replacement (lead):** "A harness sends a request to a model endpoint and gets back an inference response: the output the model computes from the input, without changing the model."

### P1-10 · Slides 27 and 30 · MCP is never expanded

**Quote:** Slide 27 subtitle: "MCP, connectors, integrations: the name of the protocol changes." Slide 30 kicker: "WHY MCP EXISTS". Slide 30 body never uses the letters MCP or spells them out.

**Why it fails:** MCP appears on the first screen (slide 00 lead), in the slide 27 subtitle, in the slide 30 kicker and in three inspector "related" entries, and "Model Context Protocol" appears nowhere in the guide. Slide 30 explains what "a protocol" is in general but never names the one the reader came to read about, so the acronym stays a floating label.

**Replacement (slide 27 subtitle):** "MCP (Model Context Protocol), connectors, integrations: the name of the protocol changes. A tool call goes out with credentials attached, and a result comes back."
**Replacement (slide 30, first body paragraph after the diagram):** add "MCP, the Model Context Protocol, is one published standard for that contract." before "Name, description, input schema, result."

### P1-11 · Slide 13 · "orchestrator" and "subagent" used without definition

**Quote:** "The main model or orchestrator keeps the overall objective and dependency graph." / "Native subagents often share tool semantics, execution state, and context conventions with their parent harness."

**Why it fails:** Both terms are new on this slide. "Orchestration" was listed as a word the reader did not need to know yet (slide 00), and "subagent" appeared once in the slide 00 jargon list. The slide never says what either is, so the section on delegation rests on two unknown nouns.

**Replacement:** "The main model, acting as an orchestrator (the part that splits work and tracks the pieces), keeps the overall objective and dependency graph." and "Native subagents (workers started by the same harness) often share tool semantics, execution state, and context conventions with their parent harness."

### P1-12 · Slide 00 · "diff", "repository" and "session" in the seven cards

**Quote:** "Prompt, diff and command output in one text stream." / "The agent sits in a panel beside your editor, and its changes arrive as a diff." / "New session started from an issue on the repository host. The session runs against the repository, not a folder on your laptop." / "A cloud session: GitHub Copilot app" / "The same session open on a desktop and a phone."

**Why it fails:** "Diff", "repository" and "session" are never defined anywhere in the guide, and all three are in captions a newcomer reads to understand the screenshots. The GitHub card in particular stacks "session", "issue" and "repository host" in two sentences. A reader without developer habits cannot tell whether the work happens on their computer or somewhere else.

**Replacement (terminal caption):** "Prompt, diff (the lines added or removed) and command output in one text stream. The work happens on your machine."
**Replacement (editor caption):** "The agent sits in a panel beside your editor, and its changes arrive as a diff (the lines added or removed)."
**Replacement (GitHub issue card):** "A new agent session started from an issue on GitHub, where the project's files live. The session runs against that project, not a folder on your laptop."
**Replacement (cloud session card):** "The same session (one task the agent is working on) open on a desktop and a phone: the work is not tied to the window in front of you."

---

## P2 findings

### P2-1 · Slide 00 · Lead lists ACP and never returns to it

**Quote:** "People talk about models, harnesses, tools, memory, MCP, ACP, agents, subagents, gateways, subscriptions, API keys, and swarms as though everyone already knows how those pieces fit together."

**Why it fails:** Every other name in the list reappears somewhere in the guide; ACP never appears again. A newcomer who stops on it has nowhere to go.
**Replacement:** remove "ACP, " from the list.

### P2-2 · Slide 00 · "the build track" before tracks are introduced

**Quote:** "A file, a loop and a model call. No window at all. This is the shape the build track assembles."

**Why it fails:** "Build track" is the name of a rail section the reader has not met yet, and nothing on slide 00 explains that the guide has tracks.
**Replacement:** "A file, a loop and a model call. No window at all. The Build section takes this shape apart and rebuilds it."

### P2-3 · Slide 00 · "prompt box" and "tool call" used before glossing

**Quote:** "They differ in where the prompt box sits, where the work runs, and what you review afterwards." / "generates text, structured data, or a proposed tool call."

**Why it fails:** "Prompt" and "tool call" are technical senses used before their definitions on slides 15 to 21.
**Replacement (paragraph under the heading):** "They differ in where you type the request, where the work runs, and what you review afterwards."
**Replacement (MODEL card):** "Processes the information it receives and generates text, structured data, or a request to use a tool. It does not automatically change your files."

### P2-4 · Slide 06 · Subtitle is an imperative with no addressee

**Quote:** "Use ordinary rules for obvious facts and models where interpretation is genuinely useful."

**Why it fails:** Reads as advice to a developer building a classifier, not a consequence for a newcomer; "use" has no subject.
**Replacement:** "An ordinary rule settles obvious facts; a model earns its place only where meaning has to be inferred."

### P2-5 · Slide 11 · Subtitle is an imperative

**Quote:** "Do not treat the model's context as an unlimited storage bin."

**Why it fails:** Mild authoring tone ("do not treat") where the guide elsewhere states consequences.
**Replacement:** "The model's context is not an unlimited storage bin."

### P2-6 · Slide 11 · Undefined retrieval jargon

**Quote:** "Sometimes a filename search or grep is enough. For code, AST-aware search can find structural matches. Full-text search, databases, or semantic retrieval may help when the information is harder to locate." Also "Reusing stable prompt prefixes may also help inference caching when the provider supports it."

**Why it fails:** "grep", "AST-aware search", "semantic retrieval" and "inference caching" are four undefined technical terms in one section aimed at a beginner. Grep also assumes a Unix habit.
**Replacement (first sentence):** "Sometimes a filename search or a plain text search with a tool such as grep is enough. For code, a search that understands structure can find matches."
**Replacement (second):** "Full-text search, databases, or a retrieval method that matches on meaning may help when the information is harder to locate."
**Replacement (caching sentence):** "Reusing stable prompt prefixes may also let the provider reuse earlier computation, which it calls inference caching, when that provider supports it."

### P2-7 · Slide 12 · Undefined provider jargon

**Quote:** "An ID token identifies a login; an access token authorizes specified access." / "Use documented API or OAuth credentials" / Diagram: "Provider / gateway" / "Services such as cloud model platforms or aggregators"

**Why it fails:** "API", "OAuth", "gateway" and "aggregator" carry the providers slide without a gloss; OAuth in particular means nothing to a reader who has never integrated a service.
**Replacement ("Use documented API or OAuth credentials"):** "Use documented API or OAuth credentials (a key issued for a program, or a sign-in flow a provider supports)"
**Replacement (diagram box):** change "Provider / gateway" to "Provider or gateway" and add one sentence before the diagram: "A gateway or aggregator is a service in the middle that forwards requests to a model provider and may handle billing."

### P2-8 · Slide 17 · Subtitle carries a roadmap and an absolute

**Quote:** "A loop is the only trick an agent loop is built from. Everything after this is a loop with more parts."

**Why it fails:** "Everything after this" is a roadmap note in a subtitle; "only trick" overstates, and slide 16 already said every concept is made of the same three kinds of line.
**Replacement:** "A loop repeats one block for every item in a list. An agent loop is the same shape with more parts inside it."

### P2-9 · Slides 17 and 20 · Script reference points at the wrong block

**Quote:** Slide 17: "Lines 30 to 34 of the whole script", shown above a `for name in files:` example that is not in the script. Slide 20: "Lines 30 to 34 of the whole script", shown above `MESSAGES[0]["content"] = (...)` and `json.loads(raw)`, which are also not lines 30 to 34.

**Why it fails:** In the slide 15 script, lines 30 to 34 are the start of the agent loop (`for turn`, `reply`, `decision`, `if done`, `break`). Clicking the reference jumps there and shows different code from the code on screen. A reader checking the claim against slide 15 cannot reconcile the two.
**Replacement (slide 17):** "A loop, before the agent loop"
**Replacement (slide 20):** "The parse step, lines 31 and 32 of the whole script"

### P2-10 · Slide 18 · "POST", "string" and "headers" used without gloss

**Quote:** "The request is a POST with three parts: an address, a set of headers, and a body." / "API_KEY is a secret string you keep outside the code."

**Why it fails:** Slide 18 is the reader's first HTTP request; "POST" and "headers" are named but not explained, and "string" is used before slide 19 defines it.
**Replacement:** "The request is a POST (one kind of request that sends data) with three parts: an address, a set of headers (extra lines such as who is asking), and a body."
**Replacement (the API_KEY clause):** "API_KEY is a secret value (a string of characters) you keep outside the code."

### P2-11 · Slide 21 · "Three checks" but only one is on the slide

**Quote:** "WHAT YOUR PROGRAM CONTRIBUTES / Whether it exists, is valid, is allowed / Three checks before anything runs."

**Why it fails:** The code on slide 21 performs one check (`if wanted in TOOLS`). The argument and path checks are introduced on slide 22 and slide 25. A reader counting the checks cannot find the other two.
**Replacement:** "WHAT YOUR PROGRAM CONTRIBUTES / Is this a name I defined? / One check before anything runs. The argument and path checks come with the tool on slide 22."

### P2-12 · Slide 24 · Closing callout overstates what the reader did

**Quote:** "**You have now written an agent harness.** Everything else in this guide (permissions, memory, subagents, cheaper models, local models) is about making this loop safe, affordable and useful."

**Why it fails:** The reader has read the script, not written it (the track never has them type code). It also summarises the remaining guide structure at them, which is a small roadmap leak.
**Replacement:** "**You have now read a complete agent harness.** The rest of this guide (permissions, memory, subagents, cheaper models, local models) shows what makes this loop safe, affordable and useful."

### P2-13 · Slide 30 · Subtitle is a sentence fragment

**Quote:** "Because a published tool already speaks to a system you do not reach directly."

**Why it fails:** A "Because..." clause standing as a sentence reads like an answer in a Q&A draft; the title already asks the question.
**Replacement:** "A published tool already speaks to a system you do not reach directly."

### P2-14 · Slide 30 · Closing paragraph is a roadmap about the guide

**Quote:** "From here the guide continues with what a model is made of (the local models track) and with the case study's sections on context, memory, providers and delegation."

**Why it fails:** Third-person description of the guide's own contents at the end of a slide about protocols; also uses "the case study" for the Understand track.
**Replacement:** "Next is what a model is made of, then the running example's notes on context, memory, providers and delegation."

### P2-15 · Slides 25, 28, 30 and the rail · Three names for two things

**Quote:** Slide 25: "The case study drew these steps as boxes." Slide 28: "The case study's provider slide covers how subscriptions and API keys differ." Slide 0 rail label: "The problem we're solving"; slide 40 list and related panels: "Why this guide exists".

**Why it fails:** The Understand track is called "the running example" in the case bar, "the case study" in body text and "Understand" in the rail; slide 00 is called "Your AI subscription can do more", "The problem we're solving" and "Why this guide exists" in three places. A newcomer has to work out whether these are the same sections.
**Replacement (pick one name per thing):** use "the running example" everywhere for the track ("The running example drew these steps as boxes." / "The provider slide in the running example covers...") and use "The problem we're solving" for slide 00 in the map list and related panels.

### P2-16 · Slide 31 (and 32, 33) · Run locally case bar uses terms before definition

**Quote:** "What the weights are, what quantization costs, and what running it yourself means"

**Why it fails:** "Weights" is defined on slide 32 and "quantization" on slide 34, but the bar shows both from slide 31 onward.
**Replacement:** "What a model is made of, and what changes when it runs on your machine"

### P2-17 · Slide 33 · "attention" named without explanation

**Quote:** "One component inside a layer, attention, mixes information across positions in the input."

**Why it fails:** "Attention" is a technical term dropped in a parenthetical with no plain description of the job it does.
**Replacement:** "One component inside a layer, called attention, lets each position in the input use information from the other positions."

### P2-18 · Slide 37 · "Autoregressive" and "sampling rule" undefined

**Quote:** Heading "Autoregressive text generation"; "The model produces scores for the next token, and a sampling rule selects one."

**Why it fails:** Two technical labels the slide never explains; a newcomer cannot tell what "autoregressive" adds to "text generation".
**Replacement (heading):** "Text generation, one token at a time"
**Replacement (sentence):** "The model produces scores for the next token, and a selection rule (the sampling setting) picks one."

### P2-19 · Slide 11 · Inspector Related links are stale or self-referential

**Quote:** Related panel on slide 11: "Inference caching / Open slide 12" and "Retrieval and RAG / Open slide 11".

**Why it fails:** "Retrieval and RAG" points at the slide the reader is already on, and slide 12 does not cover inference caching (slide 11 does). A reader following either link does not find the explanation promised.
**Replacement:** remove "Retrieval and RAG" from the slide 11 related list; change "Inference caching" to "Context window" with target 23.

### P2-20 · Slide 09 · Inspector Related "Observability" points at slide 10

**Quote:** Related panel on slide 09: "Observability / Open slide 10".

**Why it fails:** Slide 10 never uses the word or covers observability; it covers interruptions and recovery. The promise of an explanation is not kept.
**Replacement:** remove "Observability" from the slide 9 related list (the existing "Failure recovery" link already covers slide 10).

### P2-21 · Slide 19 · Inspector Related repeats the same target twice

**Quote:** Related panel on slide 19: "Model versus harness / Open slide 02" and "What the model does / Open slide 02".

**Why it fails:** Two entries, same slide, different labels; the panel reads as unfinished.
**Replacement:** keep "What the model does / Open slide 02" and change "Model versus harness" to "The harness / Open slide 03".

### P2-22 · Slide 22 · Inspector roadblock refers to its own slide in the third person

**Quote:** "Resolve the path and confirm it stays inside the base folder, as the real move_file on slide 22 does with BASE and target.parents."

**Why it fails:** While the reader is on slide 22, "on slide 22" is an author's cross-reference and makes the panel sound like it was written for a different page.
**Replacement:** "Resolve the path and confirm it stays inside the base folder, as the real move_file above does with BASE and target.parents."

---

## Subtitle and lead sweep by slide

| Slide | Subtitle | Lead |
|---|---|---|
| 00 | OK | OK (P2-1 to P2-3 jargon) |
| 01 | **P0-1** | OK |
| 02 | OK | OK |
| 03 | OK | OK (context P1-7) |
| 04 | OK | OK |
| 05 | OK | OK |
| 06 | P2-4 | OK |
| 07 | OK | OK |
| 08 | OK | OK |
| 09 | OK | OK |
| 10 | OK | OK |
| 11 | P2-5 | OK |
| 12 | OK | OK (inference P1-9) |
| 13 | OK | OK (P1-11 jargon) |
| 14 | OK | OK |
| 15 | P1-3 | OK |
| 16 | OK | OK |
| 17 | P2-8 | OK |
| 18 | OK | OK (P2-10 jargon) |
| 19 | OK | P1-6 |
| 20 | OK | OK |
| 21 | OK | OK |
| 22 | OK | OK |
| 23 | OK | OK |
| 24 | OK | OK |
| 25 | P1-5 | OK (naming P2-15) |
| 26 | OK | OK |
| 27 | P1-10 | OK |
| 28 | OK | OK |
| 29 | OK | OK |
| 30 | P2-13 | OK |
| 31 | OK | OK |
| 32 | OK | OK |
| 33 | OK | OK |
| 34 | OK | OK |
| 35 | OK | OK |
| 36 | OK | OK |
| 37 | OK | OK |
| 38 | OK | OK |
| 39 | OK | OK |
| 40 | OK | OK (card P0-4) |

---

## Inspector panel text (src/content/*.data.js)

Checked every Related, Roadblocks and State entry for author-voice leaks and stale claims.

**Leaks found:** only the self-reference on slide 22 (P2-22). The rest of the inspector copy is addressed to the reader and consistent with the voice contract.

**Stale or wrong targets found:** slide 11 related self-link and wrong caching target (P2-19), slide 9 "Observability" target (P2-20), slide 19 duplicate target (P2-21).

**Checked and fine:** all Roadblocks entries on slides 00 to 40 are written as cause plus practical response and point to steps that exist; the atlas states (slide 05 "12 files inventoried", slide 06 "9 likely destinations / 3 files held for review", slide 08 "9 moves pass initial checks / 3 files remain untouched", slide 09 "9 files moved / 3 files left for review") agree with the slide copy and arithmetic (9 + 3 = 12); the map data and map graph notes are reader-facing.

---

## Checked and found fine

- The slide 00 subtitle and lead are reader-facing. The lead's list of terms is intentional framing, apart from ACP (P2-1).
- Slides 02, 04, 05, 07, 08, 09, 10, 12, 14, 16, 18, 20, 21, 22, 23, 24, 26, 27, 28, 29, 31 to 39 have subtitles that state the consequence without authoring voice.
- Leads on all slides except 19 and 25 read as explanation to the reader; the strongest ones (slides 01, 03, 16, 26, 32, 39) are plain and direct.
- The 41-line script count on slide 15 is accurate, the setup/ask/tools/loop line references on slides 18, 21 and 23 match slide 15, and the loop table on slide 24 maps to slides that exist.
- Quantization and memory arithmetic on slides 34 and 35 is consistent with 7B, 13B and 70B at 4-bit and 16-bit.
- Roadblock counts, the six safeguard layers, and the nine-moves-plus-three-held numbers agree across slides and state panels.
- Em dash count in the built file: 0 (build gate passed).

---

## Not done

No slide source, data file, style or script was edited. Each finding above proposes the smallest drop-in edit; the choice of which to apply is left to the owner.
