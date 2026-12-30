export function compute({ winnersM = 800, losersM = 480, transferPct = 0 } = {}) {
  const G = Math.max(0, Number.isFinite(Number(winnersM)) ? Number(winnersM) : 800);
  const L = Math.max(0, Number.isFinite(Number(losersM)) ? Number(losersM) : 480);
  const tPct = Math.max(0, Math.min(200, Number.isFinite(Number(transferPct)) ? Number(transferPct) : 0)) / 100;
  const netSurplusM = G - L;
  const transferPaidM = tPct * L;
  const winnersNetM = G - transferPaidM;
  const losersNetM = transferPaidM - L;
  return { netSurplusM, winnersNetM, losersNetM, passesKH: netSurplusM > 0 ? 1 : 0, paretoNow: (winnersNetM >= 0 && losersNetM >= 0) ? 1 : 0 };
}
