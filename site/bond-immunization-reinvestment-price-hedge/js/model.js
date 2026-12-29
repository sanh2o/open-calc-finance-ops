export function compute({ couponPct, yieldPct, matYr, horizonYr, shockBps }) {
  const c = Number(couponPct) / 100 * 1000;
  const y0 = Math.max(0.005, Number(yieldPct) / 100);
  const y1 = Math.max(0.005, y0 + Number(shockBps) / 10000);
  const N = Math.max(2, Math.round(Number(matYr)));
  const H = Math.max(1, Math.min(N, Number(horizonYr)));
  // Compute initial price & Macaulay duration
  let p0 = 0, wSum = 0;
  for (let t = 1; t <= N; t++) {
    const cf = t === N ? c + 1000 : c;
    const pv = cf / Math.pow(1 + y0, t);
    p0 += pv;
    wSum += t * pv;
  }
  const macDur = wSum / p0;
  // Terminal wealth at horizon H under shocked yield y1 (reinvest coupons up to H, sell remaining cash flows at H)
  let wealthBase = p0 * Math.pow(1 + y0, H);
  let wealthShock = 0;
  for (let t = 1; t <= N; t++) {
    const cf = t === N ? c + 1000 : c;
    wealthShock += cf * Math.pow(1 + y1, H - t);
  }
  const driftPct = (wealthShock - wealthBase) / wealthBase;
  return { macDur, wealthBase, wealthShock, driftPct };
}
