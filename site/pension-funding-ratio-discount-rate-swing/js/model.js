export function compute({ assetsM, annualPayM, years, discPct }) {
  const A = Math.max(0, Number(assetsM));
  const C = Math.max(1, Number(annualPayM));
  const N = Math.max(1, Math.round(Number(years)));
  const r = Math.max(0.001, Number(discPct) / 100);
  const pvLiabM = C * ((1 - Math.pow(1 + r, -N)) / r);
  const fundedRatio = A / pvLiabM;
  const surplusM = A - pvLiabM;
  // Approximate modified duration via finite difference (+10 bps)
  const rUp = r + 0.001;
  const pvUp = C * ((1 - Math.pow(1 + rUp, -N)) / rUp);
  const modDur = ((pvLiabM - pvUp) / pvLiabM) / 0.001;
  return { pvLiabM, fundedRatio, surplusM, modDur };
}
