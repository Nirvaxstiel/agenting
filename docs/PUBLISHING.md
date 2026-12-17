# Publishing

One branch, two hosts. `pages` holds a single file, `index.html`, which is the built
`dist/agenting.html`. Nothing else is on that branch, so both hosts serve the guide at their
site root.

Why `pages` and not `gh-pages`: GitHub Pages can be pointed at any branch, and Codeberg Pages
reads a branch named `pages`. One branch, one deploy, both hosts.

## Deploy

```
python tools/publish.py
```

That builds the guide, writes the result to `index.html` on the `pages` branch as a new
commit, and pushes the branch to every push URL of `origin`. Use `--no-push` to do the local
half only.

## One-time setup, GitHub

1. Repository, Settings, Pages.
2. Source: **Deploy from a branch**.
3. Branch: **pages**, folder **/ (root)**. Save.
4. Site: `https://nirvaxstiel.github.io/agenting/`

## One-time setup, Codeberg

The repository has to be public.

1. Repository, Settings, Webhooks, **Add webhook**.
2. Type: **git-pages**.
3. Site URL: `https://nirvaxstiel.codeberg.page/agenting/`
4. Branch filter: **pages**.
5. Add webhook. The next push to `pages` is served.
6. Site: `https://nirvaxstiel.codeberg.page/agenting/`
7. Codeberg takes its default branch from the first branch pushed. If that was `pages`, set Settings, General, Default branch to `master` so the source is what people see first.

## Why not GitHub Actions

Codeberg runs `.github/workflows` when `.forgejo/workflows` is absent, but GitHub Actions are
not compatible: the runner labels and the deploy actions do not exist there. One workflow
cannot publish to both hosts. A branch needs no CI at all, which is why it is used here.

`.nojekyll` is insurance. The built HTML contains no `{{` or `{%` sequences, so GitHub's
Jekyll step would pass it through unchanged; the empty file removes that dependency.

## Remotes

`origin` fetches from GitHub and pushes to both hosts, so a normal `git push origin master`
updates both. Check with `git remote -v`: one fetch line, two push lines.
