export function compute({ upPct = 20, downPct = 20, strike = 100, rPct = 5 } = {}) {
  const S = 100;
  const u = 1 + Math.max(0.02, Number.isFinite(Number(upPct)) ? Number(upPct) : 20) / 100;
  const d = Math.max(0.2, 1 - Math.max(0.02, Number.isFinite(Number(downPct)) ? Number(downPct) : 20) / 100);
  const K = Math.max(50, Number.isFinite(Number(strike)) ? Number(strike) : 100);
  const r = Math.max(0, Number.isFinite(Number(rPct)) ? Number(rPct) : 5) / 100;
  const growth = Math.exp(r);
  const pRaw = (growth - d) / (u - d);
  const pStar = Math.max(0.01, Math.min(0.99, pRaw));
  const cUp = Math.max(0, S * u - K);
  const cDn = Math.max(0, S * d - K);
  const delta = (cUp - cDn) / (S * u - S * d);
  const callVal = Math.exp(-r) * (pStar * cUp + (1 - pStar) * cDn);
  return { callVal, delta, pStarPct: pStar * 100, cUp };
}
