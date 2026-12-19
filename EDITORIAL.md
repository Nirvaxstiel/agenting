# Editorial contract

The manifesto is how I think about this subject. The page is how someone else makes sense of it.
This file is the gate every content node passes before it ships.

**North star:** understand the machinery, understand your options, make your own choice.

---

## 1. The ten rules

1. **Explain before recommending.** Context first; advice only after the reader can evaluate it.
2. **Separate fact from opinion.** Label a preference as a preference. Capabilities, prices and
   limits are facts with a date on them; assessments are opinions.
3. **Show trade-offs.** Every meaningful option names what it costs, what it gives up, who it
   suits. No option is presented as the correct one.
4. **No artificial urgency.** Nobody needs an agent because an industry says so.
5. **Simplify explanations, not reality.** Do not hide a limitation to keep a sentence short.
6. **Do not add complexity without a reason.** Another component, term or diagram has to earn
   its place by explaining something.
7. **Use examples with consequences.** Show what changes when a model, tool or permission is
   added: before and after, not just "this is good".
8. **Keep commercial interests visible.** Who charges, who receives the data, what a vendor
   restricts, what a subscription does and does not include.
9. **Respect different skill levels.** A complete route for a beginner, a way deeper for a
   curious reader, no gatekeeping in either direction.
10. **Leave the decision with the reader.** The page informs. The reader decides. "Deciding not
    to use any of this" is a legitimate outcome and is stated as one.

## 2. Voice

| Do | Don't |
|---|---|
| Sound like a knowledgeable person explaining something to another person | Sound like a landing page, a paper or a sales pitch |
| Ordinary English by default; a technical term when it buys precision | Jargon used to sound sophisticated |
| Short sentences that carry a consequence | Enthusiasm, exclamation, "powerful", "unlock", "revolutionary" |
| Name the disagreement when two approaches differ | Pretend there is one universal answer |
| Admit uncertainty ("this may change", "today, at least") | State an opinion as a capability |

**Teaching pattern for any term:** explain the idea in familiar language → give it its proper
name → say what it actually does → place it in the bigger picture → say why the reader might care.

**Punctuation.** Em dashes are not used in this guide. The build gate checks for the character
and requires zero, so a colon, a semicolon, a pair of parentheses, a comma or a full stop has
to do the work instead. This applies to every content file in `src/`; outside `src/`, keep the
same habit.

**Vocabulary discipline:** *model*, *agent*, *harness*, *tool*, *provider*, *memory* and
*automation* are never swapped for one another. The terminology contract lives in slide 00 and
every track uses it.

## 3. From the manifesto to the page

| Manifesto position | How it appears |
|---|---|
| AI is not magic | Show the actual components and the loop that runs them |
| The industry overcomplicates things | First principles, no unnecessary abstractions |
| Don't lock yourself in | Provider choice, compatibility, portability, what a subscription actually grants |
| Convenience has trade-offs | Managed vs independent setups compared side by side |
| Data handling matters | Where the information goes and who processes it |
| Subscriptions aren't the only way to pay | Subscription vs metered, cost of a completed task |
| More agents aren't automatically better | When delegation and orchestration actually help |
| Prompting isn't engineering | Structured data, validation, tools, execution logic |
| Complexity must earn its place | Start with the simplest working thing; add only what a limitation forces |
| The reader keeps control | Permissions, oversight, failure modes, stopping conditions |

## 4. Tone-downs for the new material

| Raw note | Published treatment |
|---|---|
| "You are lighting up money on fire" | *The fundamentals are free and transferable; convenience has a price.* A cost section with numbers, not a warning |
| "That is fucking free" | "No subscription is required to learn how the loop works." |
| "Throwing everything into someone else's computer" | A plain inventory of what a remote call carries, and what the provider's terms say about it |
| "Some people's [X] links everything and their basement documents" | A neutral description of aggregating sources through tools, plus what that exposes |
| "OpenRouter does redaction and guardrails" | *Some intermediaries offer blocking, redaction and custom patterns. Useful, and not a guarantee.* Name it as an example, not as the answer |
| "Computer use may make this less true" | A dated opinion, labelled as one: "as of writing, …" |
| "CLI is faster than pointing and clicking" | A claim attributed to some users, with the counter-case (discoverability, error recovery) |
| "Just me though xd" | Nothing. Opinions appear as "one view", "many people find", or in a labelled aside |

## 5. Authoring conventions

Every slide is one `<article class="slide" data-slide data-kicker data-title data-subtitle>` inside
the deck. Per-slide data (case state, roadblocks) lives in the matching
`*.data.js`; the Related panel is derived instead from `{{ref:key|text}}` markers in the prose.
Available building blocks: `callout` (+ `warning` / `good`), `two-col`, `three-col`,
`mini-card` (+ `tag`), `steps`/`step-row`/`step-no`, `file-window`, `criteria`, `diagram`/
`diagram-row`/`diagram-box` (+ `emphasis`)/`arrow`, `codebox`, `inline-code`, `pill-row`/`pill`,
`table-wrap`, `plain-list`, `branch-grid`/`branch`, plus the track-A `codepair` and the
`loop-demo` experiment.

Rules of the house:

- Run `python tools/classdiff.py` before merging a lane and justify any new class. Reuse the
  primitive vocabulary first: `box` (+ `--md`/`--xs`/`--soft`), `mini-card`, `tag`, `callout`
  (+ `good`/`warning`), `caption`, `kicker`, `button` (+ `--accent`/`--ghost`), `control`,
  `three-col`/`two-col`, `steps`/`step-row`, `table-wrap`, `runbox`/`window-head`, `code`,
  `cmdk-hit` rows (dropdown/listbox), `details`.
- `python tools/deadcode.py` runs inside `tools/verify.py` and fails on a class, id, custom
  property, selector target, export or tool helper with no consumer. Remove the emitter and its
  consumer in the same pass.
- One idea per slide. The subtitle states the consequence, not the topic.
- A `warning` callout is for a real limitation or a common mistake. Never for decoration.
- Roadblocks are things that actually interrupt that step, with a cause and a response.
- Related concepts point at slides that exist, through `{{ref:key|text}}` in the prose. Wrap the first salient mention per paragraph; the build fails if an article names no other slide. A ref renders as an inline keyword link, so it must stay `display: inline` in CSS: an inline-block with vertical padding grows the line box and breaks the paragraph rhythm.
- Numbers get a source or a qualifier ("illustrative", "as of <date>").
- Code is shown with its meaning beside it, never as a wall.
