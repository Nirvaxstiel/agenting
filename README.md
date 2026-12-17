# Your AI Subscription Can Do More

A friendly little website about AI agents, written for someone starting from zero.

I made this because most explanations of agents open with products and vocabulary, and never get
to the loop underneath. This one does the opposite: one ordinary task, then the machinery, then
what it costs and what happens to your data. You can read it in an afternoon and come away able
to ask better questions about anything that calls itself an agent.

**Read it here:** [GitHub Pages](https://nirvaxstiel.github.io/agenting/) ·
[Codeberg Pages](https://nirvaxstiel.codeberg.page/agenting/)

## What is on it

Three routes through one page, plus a map at the end. Take one, take all of them, or take none.

- **Understand** (slides 00 to 14). One Downloads folder, twelve files, followed from request to
  verified result.
- **Build** (slides 15 to 30). The whole script first, then from `print` to a working loop in
  Python.
- **Run locally** (slides 31 to 39). What the weights are, what quantization costs, and what
  changes when the model runs on your machine.
- **The whole map** (slide 40). How the pieces connect, every slide as a clickable index, and a
  closing choice that is yours to make.

## Reading it offline

It is one self-contained HTML file, images and all. Build it and open the result:

```
python tools/build.py      # writes dist/agenting.html
```

## Working on it

The source is split by responsibility and the build inlines everything into one file.

- `docs/STATE.md`: where things stand, how to check a change.
- `docs/DECISIONS.md`: what was decided, why, and what was rejected.
- `docs/PUBLISHING.md`: the two remotes and the `pages` branch.
- `EDITORIAL.md`: the rules every slide has to pass.
- `TODO.md`: the local list (not tracked).

```
python tools/publish.py    # build, update the pages branch, push to both hosts
```
