export function balassaPriceLevel(wageRel, tradableShare = 0.45) {
  // Tradables = 1.0 (world price); non-tradables scale with local relative wage
  return tradableShare * 1.0 + (1 - tradableShare) * Math.max(0, wageRel);
}
export function apparentUndervalPct(localUsdPrice, refUsdPrice = 5.5) {
  return (localUsdPrice / Math.max(1e-9, refUsdPrice) - 1) * 100;
}
export function impliedPppFx(localPrice, refUsdPrice) {
  return localPrice / Math.max(1e-9, refUsdPrice);
}
