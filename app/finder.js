// DealBeacon R2 — rendering, search, filters, sorting and the cross-store
// comparison table. Reads the deal list once, renders cards from it, and
// re-renders on every filter change. No network requests: everything the
// page shows comes from deals.js in this same folder.

import { DEALS, COMPARE, CHECKED_ON } from "./deals.js";
import { discountOf, savingsOf, percentOff, scoreOf, verdictOf, formatMoney, totalSavings, countNewLows, storeCount, sortDeals } from "./verdict.js";

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("count-line");
const searchBox = document.getElementById("search");
const storeSelect = document.getElementById("store-filter");
const categorySelect = document.getElementById("category-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort");

const CATEGORIES = ["All", ...new Set(DEALS.map((d) => d.cat))];
const STORES = ["All stores", ...new Set(DEALS.map((d) => d.store))];

function option(value, label) {
  const el = document.createElement("option");
  el.value = value;
  el.textContent = label;
  return el;
}

function fillSelects() {
  for (const cat of CATEGORIES) categorySelect.appendChild(option(cat === "All" ? "" : cat, cat === "All" ? "All categories" : cat));
  for (const store of STORES) storeSelect.appendChild(option(store === "All stores" ? "" : store, store));
}

function verdictClass(verdict) {
  return "pill-" + verdict.toLowerCase().replace(" ", "-");
}

function dealCard(deal) {
  const card = document.createElement("article");
  card.className = "card";
  const verdict = verdictOf(deal);
  const pct = percentOff(deal);
  card.innerHTML =
    '<div class="card-top"><span class="cat">' + deal.cat.toUpperCase() + '</span>' +
    '<span class="pill ' + verdictClass(verdict) + '">' + verdict + '</span></div>' +
    '<h3>' + deal.name + '</h3>' +
    '<p class="meta">' + deal.store + ' &middot; Checked ' + CHECKED_ON + '</p>' +
    '<p class="price"><span class="sale">' + formatMoney(deal.sale) + '</span> ' +
    '<span class="was">' + formatMoney(deal.was) + '</span> ' +
    '<span class="off">-' + pct + '%</span></p>' +
    '<p class="save">You save ' + formatMoney(savingsOf(deal)) + ' &middot; Deal score ' + scoreOf(deal) + '</p>' +
    '<p class="why">' + deal.why + '</p>' +
    '<p class="src">Source: ' + deal.source + '</p>' +
    '<a class="cta" href="' + deal.link + '" target="_blank" rel="noopener">View at ' + deal.store + ' &rarr;</a>';
  return card;
}

function currentFilters() {
  return {
    q: searchBox.value.trim().toLowerCase(),
    store: storeSelect.value,
    cat: categorySelect.value,
    minPct: parseInt(discountSelect.value, 10) || 0,
    sort: sortSelect.value,
  };
}

function applyFilters() {
  const f = currentFilters();
  let list = DEALS.filter((d) => {
    if (f.store && d.store !== f.store) return false;
    if (f.cat && d.cat !== f.cat) return false;
    if (percentOff(d) < f.minPct) return false;
    if (f.q && (d.name + " " + d.store + " " + d.cat).toLowerCase().indexOf(f.q) < 0) return false;
    return true;
  });
  list = sortDeals(list, f.sort);
  grid.replaceChildren(...list.map(dealCard));
  countLine.textContent = "Showing " + list.length + " of " + DEALS.length + " deals" +
    (f.sort === "savings" ? ", biggest savings first" : f.sort === "best" ? ", best first" : "") +
    (f.cat ? " in " + f.cat : "") +
    (f.store ? " at " + f.store : "") +
    (f.minPct ? ", " + f.minPct + "% off or more" : "") + ".";
  if (list.length === 0) {
    grid.innerHTML = '<p class="empty">No deals match those filters. Try a wider search.</p>';
  }
}

function renderStats() {
  document.getElementById("stat-deals").textContent = DEALS.length;
  document.getElementById("stat-savings").textContent = formatMoney(totalSavings(DEALS));
  document.getElementById("stat-stores").textContent = storeCount(DEALS);
  document.getElementById("stat-lows").textContent = countNewLows(DEALS);
  document.getElementById("checked-line").textContent =
    "Black Friday 2026 \u00b7 Friday, Nov 27 \u00b7 Prices checked " + CHECKED_ON + " \u00b7 Cyber Monday ends Nov 30";
}

function renderTopSavings() {
  const top = DEALS.slice().sort((a, b) => savingsOf(b) - savingsOf(a)).slice(0, 5);
  const list = document.getElementById("top-list");
  list.replaceChildren(...top.map((d, i) => {
    const li = document.createElement("li");
    li.innerHTML = "<span class='rank'>" + (i + 1) + "</span> <strong>" + d.name + "</strong> — " +
      d.store + " " + formatMoney(d.sale) + " (was " + formatMoney(d.was) + "), save " +
      formatMoney(savingsOf(d)) + " (" + verdictOf(d) + ")";
    return li;
  }));
}

function renderCompare() {
  const body = document.getElementById("compare-body");
  body.replaceChildren(...COMPARE.map((row) => {
    const tr = document.createElement("tr");
    const cells = row.prices.map((p) => {
      const best = p.store === row.best;
      return "<td class='" + (best ? "best" : "") + "'>" + p.store + " " + formatMoney(p.price) + (best ? " \u2605 lowest" : "") + "</td>";
    }).join("");
    tr.innerHTML = "<th scope='row'>" + row.name + "</th>" + cells;
    return tr;
  }));
}

function renderChips() {
  const wrap = document.getElementById("chips");
  wrap.replaceChildren(...CATEGORIES.filter((c) => c !== "All").map((cat) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = cat;
    b.addEventListener("click", () => {
      categorySelect.value = cat;
      applyFilters();
      document.querySelectorAll(".chip").forEach((c) => c.classList.remove("on"));
      b.classList.add("on");
    });
    return b;
  }));
}

// Shareable filtered views: ?q=, ?store=, ?cat=, ?min=, ?sort= set the initial
// filter state, so a link can open the finder already filtered.
function readUrlState() {
  const params = new URLSearchParams(location.search);
  if (params.get("q")) searchBox.value = params.get("q");
  if (params.get("store")) storeSelect.value = params.get("store");
  if (params.get("cat")) categorySelect.value = params.get("cat");
  if (params.get("min")) discountSelect.value = params.get("min");
  if (params.get("sort")) sortSelect.value = params.get("sort");
}

fillSelects();
readUrlState();
renderStats();
renderTopSavings();
renderCompare();
renderChips();
applyFilters();

for (const el of [searchBox, storeSelect, categorySelect, discountSelect, sortSelect]) {
  el.addEventListener("input", applyFilters);
  el.addEventListener("change", applyFilters);
}
