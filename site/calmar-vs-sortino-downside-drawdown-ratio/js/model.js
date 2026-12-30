export function compute({ annRetPct = 12, rfPct = 4, totVolPct = 18, downVolPct = 8, maxDdPct = 15 } = {}) {
  const r = Number(annRetPct) || 12;
  const rf = Number(rfPct) || 4;
  const s = Math.max(1, Number(totVolPct) || 18);
  const sd = Math.max(1, Number(downVolPct) || 8);
  const dd = Math.max(1, Number(maxDdPct) || 15);
  const excess = r - rf;
  const sharpe = excess / s;
  const sortino = excess / sd;
  const calmar = r / dd;
  return { sharpe, sortino, calmar, sortinoOverSharpe: sharpe !== 0 ? sortino / sharpe : 0 };
}
