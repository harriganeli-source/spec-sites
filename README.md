# spec-sites

An index of spec sites. Each spec site is a small, self-contained TypeScript
site that documents a specification.

## Sites

| Site | Location | Standalone repo |
| --- | --- | --- |
| **new-spec-site** | [`sites/new-spec-site`](sites/new-spec-site) | _(to be created — see below)_ |
| **msr-child** | [`sites/msr-child`](sites/msr-child) | _(to be created — see below)_ |

## Adding a new spec site

Each spec site lives under [`sites/`](sites) as a self-contained Vite + TypeScript
project. To scaffold another one, copy `sites/new-spec-site` and update its
`spec.ts` content.

## Promoting a site to its own repository

The sites here are self-contained so any one of them can be extracted into a
standalone repository:

```bash
# 1. Create an empty repo on GitHub (e.g. `new-spec-site`)
# 2. Extract the subtree into it:
git subtree split --prefix=sites/new-spec-site -b new-spec-site-export
git push git@github.com:<owner>/new-spec-site.git new-spec-site-export:main
```

Alternatively, copy the `sites/new-spec-site` directory into a fresh clone of
the new repo and commit it.
