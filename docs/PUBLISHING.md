# Publishing

GitHub Pages is built by a workflow: `.github/workflows/pages.yml` runs on every push to
`master`, builds `dist/agenting.html`, copies it to `index.html` inside the artifact, and
deploys it. There is no `pages` branch and no deploy script to remember.

Site: `https://nirvaxstiel.github.io/agenting/`

## One-time setup

1. Repository, Settings, Pages.
2. Source: **GitHub Actions**.

The workflow calls `actions/configure-pages` with `enablement: true`, so the first run can turn
Pages on by itself. If it cannot, the setting above is the fallback.

## Remotes

`origin` fetches from GitHub and pushes to both hosts, so a normal `git push origin master`
updates both. Check with `git remote -v`: one fetch line, two push lines.

## Codeberg

Codeberg Pages reads a branch named `pages` or a Forgejo Action, not a GitHub workflow. With
the branch gone, the Codeberg mirror is source only and the guide is served from GitHub. To
bring the Codeberg page back later, add `.forgejo/workflows/pages.yml` using the git-pages
action and point the repository webhook at it.
