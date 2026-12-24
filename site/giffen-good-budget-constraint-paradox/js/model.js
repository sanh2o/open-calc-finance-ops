export function giffenQty(pStaple, pMeat = 4.0, budget = 10, unitsMin = 8) {
  if (pStaple >= pMeat) return 0;
  const raw = (pMeat * unitsMin - budget) / (pMeat - pStaple);
  return Math.max(0, Math.min(unitsMin, raw));
}
