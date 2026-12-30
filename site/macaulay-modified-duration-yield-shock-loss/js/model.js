function bondPrice(N, c, y) {
  let pv = 0;
  for (let t = 1; t <= N; t++) {
    const cf = t === N ? (100 * c + 100) : 100 * c;
    pv += cf / Math.pow(1 + y, t);
  }
  return pv;
}
export function compute({ maturityYr, couponPct, shockBps }) {
  const N = Math.max(1, Math.min(40, Math.round(Number(maturityYr))));
  const c = Math.max(0, Number(couponPct) / 100);
  const y0 = 0.04; // par-ish 4% starting yield
  const dy = Number(shockBps) / 10000;
  const p0 = bondPrice(N, c, y0);
  let macNum = 0;
  for (let t = 1; t <= N; t++) {
    const cf = t === N ? (100 * c + 100) : 100 * c;
    macNum += t * cf / Math.pow(1 + y0, t);
  }
  const macDur = macNum / p0;
  const modDur = macDur / (1 + y0);
  const pNew = bondPrice(N, c, Math.max(0.001, y0 + dy));
  const actualChgPct = (pNew / p0 - 1) * 100;
  const linearChgPct = -modDur * dy * 100;
  const convexitySavePct = actualChgPct - linearChgPct;
  return { macDur, modDur, actualChgPct, linearChgPct, convexitySavePct };
}
