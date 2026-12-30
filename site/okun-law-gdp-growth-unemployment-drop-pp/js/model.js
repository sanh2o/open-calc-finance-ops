export function compute({ gdpPct = 0.0, trendPct = 3.0, slope = 0.50 } = {}) {
  const g = Number.isFinite(Number(gdpPct)) ? Number(gdpPct) : 0.0;
  const gt = Number.isFinite(Number(trendPct)) ? Number(trendPct) : 3.0;
  const c = Math.max(0.1, Math.min(0.8, Number.isFinite(Number(slope)) ? Number(slope) : 0.50));
  const gapPp = (g - gt) || 0;
  const dUnempPp = (-c * gapPp) || 0;
  const growthFor1ppCut = gt + 1 / c;
  return { dUnempPp, gapPp, growthFor1ppCut };
}
