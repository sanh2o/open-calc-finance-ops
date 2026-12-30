export function compute({ coupon = 6, rPct = 5, sigPct = 25, taxPct = 25 } = {}) {
  const C = Math.max(1, Number.isFinite(Number(coupon)) ? Number(coupon) : 6);
  const r = Math.max(0.01, (Number.isFinite(Number(rPct)) ? Number(rPct) : 5) / 100);
  const sig = Math.max(0.05, (Number.isFinite(Number(sigPct)) ? Number(sigPct) : 25) / 100);
  const tau = Math.max(0, Math.min(0.5, (Number.isFinite(Number(taxPct)) ? Number(taxPct) : 25) / 100));
  // Exact Leland (1994) perpetual-debt smooth-pasting exponent X = 2r / sigma^2
  const X = (2 * r) / (sig * sig);
  const vDef = ((1 - tau) * C / r) * (X / (X + 1));
  const riskFreeDebt = C / r;
  return { vDef, riskFreeDebt, haircutPct: ((riskFreeDebt - vDef) / riskFreeDebt) * 100, expX: X };
}
