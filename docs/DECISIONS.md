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

**Curriculum audit (2026-12-17).** A read-only audit of the guide's accuracy, lesson map and
documentation, kept at `docs/research/curriculum-audit.md`. Batches A to E are applied: the
script runs as written, the local-track numbers and diffusion wording are corrected, the
lesson map and the claims on slides 25 and 29 are repaired, slide 14 is trimmed with bridges
added, and documentation and inspector data are aligned. Batch F, the proposed context, memory
and skills material, is not applied and awaits the owner's decision.
