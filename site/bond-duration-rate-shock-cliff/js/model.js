export function bondPrice(couponPct, yldPct, years) {
  const c = couponPct, y = yldPct / 100;
  if (y === 0) return 100 + c * years;
  let pv = 0;
  for (let t = 1; t <= years; t++) pv += c / Math.pow(1 + y, t);
  pv += 100 / Math.pow(1 + y, years);
  return pv;
}
export function shockImpact(d, years, { shockPp = d.shock_pp, baseYld = d.base_yield_pct } = {}) {
  const p0 = bondPrice(baseYld, baseYld, years);
  const p1 = bondPrice(baseYld, baseYld + shockPp, years);
  const dropPct = ((p1 / p0) - 1) * 100;
  const effDur = shockPp > 0 ? (-dropPct / shockPp) : 0;
  return { years, p0, p1, dropPct, effDur };
}
