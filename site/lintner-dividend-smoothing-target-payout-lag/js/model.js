export function compute({ years = 5, speedC = 0.30, oldDiv = 1.0, targetDiv = 2.0 } = {}) {
  const t = Math.max(0, Math.round(Number.isFinite(Number(years)) ? Number(years) : 5));
  const c = Math.max(0.05, Math.min(0.95, Number.isFinite(Number(speedC)) ? Number(speedC) : 0.30));
  const d0 = Math.max(0, Number.isFinite(Number(oldDiv)) ? Number(oldDiv) : 1.0);
  const dt = Math.max(0, Number.isFinite(Number(targetDiv)) ? Number(targetDiv) : 2.0);
  const remainFrac = Math.pow(1 - c, t);
  const divNow = dt - (dt - d0) * remainFrac;
  const closedPct = (1 - remainFrac) * 100;
  const halfLifeYr = Math.log(0.5) / Math.log(1 - c);
  return { divNow, closedPct, gapLeft: Math.abs(dt - divNow), halfLifeYr };
}
