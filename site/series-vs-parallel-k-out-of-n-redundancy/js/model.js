export function compute({ compRelPct, totalN, requiredK }) {
  const p = Math.max(0.05, Math.min(0.9999, Number(compRelPct) / 100));
  const n = Math.max(1, Math.min(20, Math.round(Number(totalN))));
  const k = Math.max(1, Math.min(n, Math.round(Number(requiredK))));
  function binom(N, i) {
    let c = 1;
    for (let j = 1; j <= i; j++) c = (c * (N - i + j)) / j;
    return c;
  }
  let sysRel = 0;
  for (let i = k; i <= n; i++) {
    sysRel += binom(n, i) * Math.pow(p, i) * Math.pow(1 - p, n - i);
  }
  const sysFail = Math.max(0, 1 - sysRel);
  const seriesRel = Math.pow(p, n);
  const parallelRel = 1 - Math.pow(1 - p, n);
  return { sysRel, sysFail, seriesRel, parallelRel };
}
