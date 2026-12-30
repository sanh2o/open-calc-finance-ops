export function compute({ sig1Pct = 15, sig2Pct = 15, corr = 0.0, w1Pct = 50 } = {}) {
  const s1 = Math.max(1, Number.isFinite(Number(sig1Pct)) ? Number(sig1Pct) : 15);
  const s2 = Math.max(1, Number.isFinite(Number(sig2Pct)) ? Number(sig2Pct) : 15);
  const rho = Math.max(-1.0, Math.min(1.0, Number.isFinite(Number(corr)) ? Number(corr) : 0.0));
  const w1 = Math.max(0, Math.min(1, (Number.isFinite(Number(w1Pct)) ? Number(w1Pct) : 50) / 100));
  const w2 = 1 - w1;
  const varP = Math.max(0, w1*w1*s1*s1 + w2*w2*s2*s2 + 2*w1*w2*rho*s1*s2);
  const portVolPct = Math.sqrt(varP);
  const weightedAvg = w1 * s1 + w2 * s2;
  const cutPct = weightedAvg > 0 ? ((weightedAvg - portVolPct) / weightedAvg) * 100 : 0;
  return { portVolPct, weightedAvg, cutPct };
}
