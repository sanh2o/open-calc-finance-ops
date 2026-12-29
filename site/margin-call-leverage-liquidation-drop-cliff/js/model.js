export function compute({ leverage, maintMarginPct, equityUsd }) {
  const L = Math.max(1.1, Math.min(50, Number(leverage)));
  const m = Math.max(0.005, Math.min(0.45, Number(maintMarginPct) / 100));
  const eq = Math.max(100, Number(equityUsd));
  const positionUsd = eq * L;
  const debtUsd = positionUsd - eq;
  // Maintenance ratio: (P*(1-d) - D) / (P*(1-d)) = m  =>  1-d = (1 - 1/L)/(1 - m)
  const marginCallDrop = Math.max(0, 1 - (1 - 1 / L) / (1 - m));
  const wipeoutDrop = 1 / L;
  const equityAtCallUsd = Math.max(0, positionUsd * (1 - marginCallDrop) - debtUsd);
  const equityLostFrac = 1 - equityAtCallUsd / eq;
  return { positionUsd, marginCallDrop, wipeoutDrop, equityAtCallUsd, equityLostFrac };
}
