// Run from any directory with Node.js 18 or later.
const assert = require("node:assert/strict");
global.window = {};
require("../brands.js");
require("../groups.js");
require("../market.js");
const { LUX_BRANDS: brands, LUX_GROUPS: groups, LUX_MARKET: market } = window;

function checkUrl(value, label) {
  assert.equal(new URL(value).protocol, "https:", label);
}
function unique(values, label) {
  assert.equal(new Set(values).size, values.length, "Duplicate " + label);
}
unique(groups.map(group => group.name), "group");
unique(brands.map(brand => brand.name), "house");
const groupNames = new Set(groups.map(group => group.name));
const districts = new Set(market.corridors.map(corridor => corridor.district));

for (const group of groups) {
  assert.ok(["USD", "EUR"].includes(group.currency), group.name);
  assert.ok(group.annual.length >= 3);
  const ends = group.annual.map(entry => entry.end);
  unique(ends, "fiscal period");
  assert.deepEqual(ends, [...ends].sort());
  for (const entry of group.annual) {
    assert.ok(entry.value > 0 && Number.isFinite(entry.value));
    checkUrl(entry.source, group.name);
  }
  checkUrl(group.latest.source, group.name);
  assert.ok(Number.isFinite(group.latest.growth));
  assert.ok(group.latest.end > ends.at(-1));
}
for (const brand of brands) {
  assert.ok(groupNames.has(brand.group), brand.name);
  assert.ok(brand.origin && Number.isInteger(brand.founded) && brand.product);
  assert.ok(brand.stores.length > 0, brand.name);
  checkUrl(brand.heritageUrl, brand.name);
  checkUrl(brand.productUrl, brand.name);
  if (brand.priceUsd !== undefined) {
    assert.ok(brand.priceUsd > 0 && brand.priceLabel, brand.name);
    if (brand.priceSource) checkUrl(brand.priceSource, brand.name);
  }
  unique(brand.stores.map(store => store.address), "address within house");
  for (const store of brand.stores) {
    assert.ok(store.address && districts.has(store.district), store.name);
    checkUrl(store.url, store.name);
  }
}
checkUrl(market.source, "corridor source");
for (const corridor of market.corridors) {
  assert.ok(corridor.scope && corridor.rent > 0);
  assert.ok(corridor.availability >= 0 && corridor.availability <= 100);
}
market.notes.forEach(note => checkUrl(note.source, note.title));
console.log("Validated " + brands.length + " houses, " +
  brands.reduce((count, brand) => count + brand.stores.length, 0) +
  " boutique records, " + groups.length + " listed groups, and " +
  market.corridors.length + " corridor benchmarks.");
