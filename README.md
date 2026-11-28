[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/sanushi69/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/sanushi69/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# HomeLedger — the Marlowe household budget

A working household budget site, built for the [make.fun bounty “Make the best household budget site”](https://make.fun/bounty/best-household-budget-site-20261126-1457) ($50, deadline 29 November 2026).

HomeLedger follows one household — Maya & Tom Marlowe, Leo (9), June (6) and Biscuit the dog — through November 2026: $6,850 of income, fourteen envelopes, every dollar assigned before the month starts.

## What it does

- **Dashboard** — income, spent, left to spend and the savings rate at a glance; spending against every envelope; savings goals with progress; bills still to pay; latest transactions.
- **Transactions** — all 31 November transactions, searchable and filterable by envelope, with working add, edit and delete. Every change updates the dashboard, planner and reports at once.
- **Planner** — fourteen envelopes with planned vs spent bars; change any plan and the totals follow.
- **Bills** — recurring bills with due dates, ticked off as paid, plus an add-a-bill form.
- **Reports** — six months of income vs spending as a hand-drawn SVG chart, a spending donut, and what the numbers actually say (utilities at 92%, a projected month-end, the savings rate).

Data lives only in the browser's local storage — nothing leaves the machine, and a reset button restores the November starting figures.

## How it is built

Static files under `app/`, no build step, zero network requests. The source is split into files with one clear job each:

- `app/main.js` — hash router and event wiring
- `app/views.js` — the five pages
- `app/store.js` — state in local storage, and the figures every page shares
- `app/data.js` — the household's seed figures
- `app/charts.js` — hand-drawn SVG charts
- `app/format.js` — money and date formatting
- `app/style.css` — the whole look

Serve it with any static server, e.g. `node serve.ts` (serves `app/` on http://localhost:8080), and open `app/index.html`.

## Hand-in

`main.ts` at the repo root copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the kit's `buildDossier`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed.
