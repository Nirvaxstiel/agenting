# Your AI Subscription Can Do More

A crash course on AI agents, and a reference to look things up in.

**Read it:** https://nirvaxstiel.github.io/agenting/

The material covers, among other things:

- a guided example, one folder of files followed from request to checked result
- the agentic loop, built up from a print statement in Python
- the pieces underneath: model, harness, tools, context, providers, and the bill
- running a model on your own machine
- where data goes, and what it costs
- prompt injection, and the layers that hold: the Rule of Two, filters, approvals, data marking, sandboxes, and how to vet a skill before you install it

It is for people who are new, and for people who already use these tools and still cannot get close to what a colleague gets out of them. Same tool, very different results, and the reasons are plain once the loop underneath is visible. A short quiz at the start picks a route for the question you bring, and there are templates beside it if you would rather click one. Reading in order works too.

Every term is defined once, vendor facts carry a date and a source, and every slide has its own link. Opinions are labeled. No option is sold as the right one, and not using any of this is a valid choice. The fundamentals are free and transferable. Convenience has a price, and the page states it plainly.

The built page is one HTML file with styles, scripts and fonts inlined. It works on a phone. No account, no third-party requests.

## For developers

The source is plain files: content in `src/content/`, styles and scripts in `src/`, and a stdlib-only build.

```sh
python tools/build.py    # writes dist/agenting.html
python tools/verify.py   # build, lint, dead code check, syntax check
```

`verify.py` must end with `verify: ok`. Pushes to `master` run it and deploy to GitHub Pages, with a mirror on Codeberg. `EDITORIAL.md` holds the rules every slide is held to. Vendor facts live in dated registries under `src/content/`, never only in prose.
