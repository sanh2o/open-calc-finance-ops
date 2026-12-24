export function unitPer100g(price, grams) { return (price / Math.max(1, grams)) * 100; }
export function marginalUpgradePer100g(pLow, gLow, pHigh, gHigh) {
  return ((pHigh - pLow) / Math.max(1, gHigh - gLow)) * 100;
}
