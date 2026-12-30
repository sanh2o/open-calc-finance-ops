export function compute({ wip = 20, ratePerWk = 5 } = {}) {
  const L = Math.max(1, Number.isFinite(Number(wip)) ? Number(wip) : 20);
  const lam = Math.max(0.5, Number.isFinite(Number(ratePerWk)) ? Number(ratePerWk) : 5);
  const cycleWks = L / lam;
  const cycleDays = cycleWks * 7;
  const invTurnsYr = 52 / cycleWks;
  return { cycleWks, cycleDays, invTurnsYr };
}
