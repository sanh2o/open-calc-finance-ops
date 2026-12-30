export function compute({ meanPct = 50, trials = 4, horizon = 100 } = {}) {
  const m = Math.max(0, Math.min(100, Number.isFinite(Number(meanPct)) ? Number(meanPct) : 50));
  const n = Math.max(1, Number.isFinite(Number(trials)) ? Number(trials) : 4);
  const H = Math.max(3, Number.isFinite(Number(horizon)) ? Number(horizon) : 100);
  // UCB1 / Gittins-like index bonus in percentage points (scale factor 18 => ~+27 pp at n=2, H=100)
  const bonusPp = 18 * Math.sqrt(Math.log(H) / n);
  const indexScore = m + bonusPp;
  return { bonusPp, indexScore, beats60: indexScore >= 60 ? 1 : 0, infoRatio: bonusPp / Math.max(1, m) };
}
