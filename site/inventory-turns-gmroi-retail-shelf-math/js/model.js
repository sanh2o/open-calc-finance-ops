// GMROI = Gross Margin $ / Average Inventory Cost $ = (GM / (1 - GM)) * Inventory Turns
export function gmroi(gmPct, turns) {
  const gm = gmPct / 100;
  return (gm / Math.max(0.01, 1 - gm)) * turns;
}
export function daysInventory(turns) {
  return 365 / Math.max(0.1, turns);
}
export function profitPer100kStock(gmPct, turns) {
  return 100000 * gmroi(gmPct, turns);
}
