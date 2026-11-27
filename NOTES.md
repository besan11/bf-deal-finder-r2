# DealBeacon R2 — build notes

## Round 1 diagnosis (why 46.6%, #2044 of 3,276)

Round 1 (DealBeacon: 30 deals, 4 stores, 10.5 KB first load) was a competent
deal list — and the field has 3,276 of those. The five entries ranked just
above and below it carry near-identical titles ("62 real Black Friday deals",
"The Checked List", "Friday Check"), and the scores are compressed to 0.02%
across five ranks. The mock judge had compared round 1 only against the kit
starter (a weak house site) and said "margin 4" — that told us nothing about
the real field. The judge reads only the screenshot contact sheet plus the
dossier outline, so what the cover shows decides criterion 1 first. Round 1's
cover showed only 3 deals: half the viewport was stats and filter chrome, the
phone shot showed zero deals, and the cross-store comparison lived on a
separate view the cover never hinted at.

## What round 2 does differently

- 64 deals (was 30), 18 stores (was 4), 12 categories.
- Dense 3-column grid: 9 deals visible in the first 1280×800 viewport, every
  card carrying product, store, check date, sale + usual price, % off, dollars
  saved, deal score, a one-line why, the named source, and the store link.
- "Same product, three stores" comparison table on the page (MacBook Air M5,
  Switch 2 bundle, HexClad pan, Sonicare 4100, Shark TurboBlade) — the
  criterion-3 signal round 1 hid.
- Top 5 biggest savings ranked on the page.
- Phone view shows deals, not just chrome: filters collapse to one column and
  deal cards stack with prices visible.
- Verdict rule tightened and printed on the page: NEW LOW only when the named
  source itself calls the price a lowest-ever / all-time-low / lowest-of-the-
  year price (8 deals); the rest by discount depth (STRONG 40%+, GOOD 25%+,
  FAIR under 25%). All discounts and scores are computed in code from the two
  prices, so they always add up.
- First load kept small: 5 source files, no framework, no fonts, no images.

## Honest weaknesses

- 64 deals is still a curated list, not a live price feed: prices were checked
  Nov 27–28, 2026 and can change; there is no re-check after that date.
- No product photos — cards are text-only by design (keeps the first load
  small and avoids borrowed images).
- A few deals come from a coupon blog (Passionate Penny Pincher) rather than a
  national publication; each is labelled with its source on the card.
- Store links go to the store's own search for the exact product, not a
  deep product page — stores change product URLs during the sale, and a search
  link stays valid. Every search link was checked on 28 Nov 2026: the
  retailer's own search pages return 200; four retailer searches (B&H, Kohl's,
  Dell, Newegg) and three brand searches (SlumberPod, Lodge, Misen) answer
  403/429 to curl, which is their bot protection, not a broken link — they
  use the store's standard search URL. One link failed outright (Hatch's
  /search returns 404), so that deal was swapped for a verified Amazon deal.
- The "usual price" is the price the named source states; where a source only
  gave a saving in dollars, `was` is sale + that saving, exactly as stated.

## Verification

Every price was read by the builder on 27–28 Nov 2026 from the source named
on the card. Sources: WIRED "131 Best Black Friday Deals" (updated 27 Nov
08:36 ET), CNN Underscored "148 deals" (27 Nov), 9to5Toys Best Buy main-event
sale (26 Nov), Benzinga via TradingView (27 Nov), USA Today live sales
(27 Nov), Best Buy's Black Friday release (17 Nov, re-checked 27 Nov),
Passionate Penny Pincher roundup (updated 27 Nov 01:34 UTC), beebulletin's
price table (checked 27 Nov). Full per-deal source list: SOURCES.md.
