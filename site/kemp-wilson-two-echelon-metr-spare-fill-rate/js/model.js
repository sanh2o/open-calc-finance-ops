export function compute({ lambda = 2.0, spares = 4 } = {}) {
  const lam = Math.max(0.1, Math.min(20, Number.isFinite(Number(lambda)) ? Number(lambda) : 2.0));
  const S = Math.max(0, Math.min(40, Math.round(Number.isFinite(Number(spares)) ? Number(spares) : 4)));
  let p = Math.exp(-lam);
  let cdf = p;
  for (let k = 1; k <= S; k++) {
    p = p * lam / k;
    cdf += p;
  }
  const stockoutPct = Math.max(0, (1 - cdf) * 100);
  // Exact expected backorder EBO = sum_{k>S} (k-S) P(k) = lam*(1 - CDF(S-1)) - S*(1 - CDF(S))
  let cdfPrev = 0;
  if (S >= 1) {
    let q = Math.exp(-lam);
    cdfPrev = q;
    for (let k = 1; k <= S - 1; k++) { q = q * lam / k; cdfPrev += q; }
  }
  const ebo = Math.max(0, lam * (1 - cdfPrev) - S * (1 - cdf));
  return { readyPct: cdf * 100, stockoutPct, ebo, safetySpares: S - lam };
}
