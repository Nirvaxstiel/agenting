# Your AI Subscription Can Do More

An interactive field guide to AI agents, written for someone starting from zero.
Three routes in one page, plus a map at the end.

- **Understand** (slides 00 to 14). One folder, twelve files, followed from request to verified result.
- **Build** (slides 15 to 30). From `print` to a working harness loop, in Python. Slide 15 shows the whole script first; its shaded blocks preview and open the lesson that builds each part.
- **Run locally** (slides 31 to 39). What the weights are, what quantization costs, and what running it yourself means.
- **The whole map** (slide 40). A concept graph of how the pieces connect, every slide as a clickable index, and the closing choice.

## Layout

```
src/index.html        shell: topbar, deck frame, inspector, palette markup
src/styles/           tokens, shell, components, palette, tracks, experiments, responsive
src/js/               engine, router, palette, code highlighting, loop demo, concept graph, overview blocks, boot
src/content/          per-track markup (atlas, build, local, map) and their data objects
tools/build.py        inlines everything into dist/agenting.html
EDITORIAL.md          the rules every slide has to pass
docs/STATE.md         where things stand, how to check a change, open work
docs/DECISIONS.md     what was decided, why, and what was rejected
```

The source is split so each responsibility has one home. `tools/build.py` concatenates
the pieces into a single self-contained HTML file, which is the thing you copy
somewhere else.

## Build

```
python tools/build.py      # writes dist/agenting.html
```

No dependencies, standard library only.

## Conventions

- Every slide is an `<article class="slide" data-slide="N" data-track="..." data-kicker="..." data-title="..." data-subtitle="...">`.
- Slide numbers are absolute across the whole page, not per track.
- Per-slide inspector content lives in `src/content/<track>.data.js` under `window.DECK_SLIDES[N]`.
- Navigation, case-bar and phase configuration live in `src/content/tracks.js`.
- Editorial rules: see `EDITORIAL.md`.
