# Top 250

A cross-list consensus of the best books, movies, television series, albums, and video games. The site is a zero-dependency static reader for the research wiki: opened lists, methods, overlap tables, and the inclusion rule. It does not invent ranks to fill empty places.

Live site: [https://acolyer13.github.io/top-250/](https://acolyer13.github.io/top-250/)

## Build locally

```bash
node scripts/build.js
```

That command parses `research/wiki/` into `_site/`. Open `_site/index.html` through a local static server so the hash routes and JSON fetches resolve:

```bash
python3 -m http.server 8080 --directory _site
```

Then visit [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Research

The method, the blocked lab, and the brief live in `research/` and are not copied into the published site:

- `research/AGENTS.md` — wiki rules, ownership, and evidence gates
- `research/research-brief.md` — the questions a primary source can answer
- `research/program.md` — draft, gate blocked; do not edit
- `research/lab/` — unconfigured; do not run

`research/raw/` is empty. Nothing there is a source. Lists change. The wiki records a retrieval date for every source it actually opened.
