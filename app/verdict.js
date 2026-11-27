// DealBeacon R2 — deal math. Every number on the site comes from here, so a
// discount always matches its two prices and a verdict always follows the
// same rule. Nothing is typed by hand.

export function discountOf(deal) {
  return (deal.was - deal.sale) / deal.was;
}

export function savingsOf(deal) {
  return deal.was - deal.sale;
}

export function percentOff(deal) {
  return Math.round(discountOf(deal) * 100);
}

// Deal score 0-99: 70% discount depth, 30% dollars saved (capped at $500 of
// savings counting full weight). A deep cut on a cheap item and a shallow cut
// on a big ticket can both score well; neither alone tops the list.
export function scoreOf(deal) {
  const depth = discountOf(deal) * 70;
  const dollars = Math.min(savingsOf(deal), 500) / 500 * 30;
  return Math.min(99, Math.round(depth + dollars));
}

// Verdict rule, printed in the legend on the site:
// NEW LOW — the named source itself calls this a lowest-ever / all-time-low /
//   lowest-of-the-year price. Never claimed from the discount alone.
// STRONG — 40% or more off the usual price.
// GOOD   — 25% or more off.
// FAIR   — a real cut under 25%: still a deal, just not a headline one.
export function verdictOf(deal) {
  if (deal.low) return "NEW LOW";
  const pct = discountOf(deal);
  if (pct >= 0.4) return "STRONG";
  if (pct >= 0.25) return "GOOD";
  return "FAIR";
}

export function formatMoney(n) {
  const s = n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return "$" + s.replace(/\.00$/, "");
}

export function totalSavings(deals) {
  return deals.reduce((sum, d) => sum + savingsOf(d), 0);
}

export function countNewLows(deals) {
  return deals.filter((d) => d.low).length;
}

export function storeCount(deals) {
  return new Set(deals.map((d) => d.store)).size;
}

// Sort orders the finder offers. "best" sorts by deal score, then by dollars
// saved; the others are plain price / discount sorts.
export function sortDeals(deals, mode) {
  const list = deals.slice();
  if (mode === "discount") return list.sort((a, b) => discountOf(b) - discountOf(a));
  if (mode === "savings") return list.sort((a, b) => savingsOf(b) - savingsOf(a));
  if (mode === "price-asc") return list.sort((a, b) => a.sale - b.sale);
  if (mode === "price-desc") return list.sort((a, b) => b.sale - a.sale);
  return list.sort((a, b) => scoreOf(b) - scoreOf(a) || savingsOf(b) - savingsOf(a));
}
