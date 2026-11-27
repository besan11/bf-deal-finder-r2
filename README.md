# DealBeacon R2 — 64 verified Black Friday deals, biggest savings first

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/competitions/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/besan11/bf-deal-finder-r2/rank.svg)](https://make.fun/competitions/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/besan11/bf-deal-finder-r2/reward.svg)](https://make.fun/competitions/black-friday-deal-finder-01)

64 real Black Friday deals with verified prices, honest verdicts and cross-store
price comparisons. Every price was checked Nov 27–28, 2026 from a named source
(WIRED, CNN Underscored, 9to5Toys, Benzinga, USA Today, Best Buy's own release,
Passionate Penny Pincher). Discounts and deal scores are computed in code from
the two prices, so they always add up. Total savings if you bought one of each:
$12,221.10.

## What it does

- 64 deals across 12 categories and 18 stores, each with product, store, sale
  price, usual price, discount, store link, check time and source.
- Honest verdicts: NEW LOW only when the named source itself calls the price a
  lowest-ever / all-time-low / lowest-of-the-year price; STRONG (40%+), GOOD
  (25%+), FAIR (under 25%).
- Search plus filters by category, store and minimum discount, and 5 sort
  orders — biggest dollar savings first by default.
- Top 5 biggest savings, and a "Same product, three stores" comparison table
  (MacBook Air M5, Switch 2 bundle, HexClad pan, Sonicare 4100, Shark
  TurboBlade) showing who is actually cheapest.
- Static files only, no build step, no network requests at run time. Serve
  `app/` with any static server and open `index.html` — for example
  `python3 -m http.server` inside `app/`, or `npx serve app/`.

## Run it

Serve `app/` with any static HTTP server and open `index.html`.

## Why this is a rebuild

Round 1 (DealBeacon, 30 deals, 4 stores) scored 46.6%, rank #2044 of 3,276 —
the field is full of near-identical 30-deal lists, and the round-1 cover showed
only 3 deals above the fold with half the screen spent on stats and filters.
Round 2 fixes exactly that: twice the deals, 18 stores, a dense 3-column grid
that shows 9 deals in the first viewport, the comparison table on the page, and
a phone view that actually shows deals. See NOTES.md for the full diagnosis
and the honest weaknesses.
