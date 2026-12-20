export function expectedDistanceKm(areaKm2, count) {
  const density = Math.max(1e-6, count / areaKm2);
  return 0.5 / Math.sqrt(density);
}
export function summarizeTiers(tiers, { includeBc = true } = {}) {
  return tiers.map((t) => {
    const branchDistKm = expectedDistanceKm(t.area_km2, t.branches);
    const withBcDistKm = expectedDistanceKm(t.area_km2, t.branches + (includeBc ? t.bc_agents : 0));
    const reductionPct = ((branchDistKm - withBcDistKm) / branchDistKm) * 100;
    return { ...t, branchDistKm, withBcDistKm, reductionPct };
  });
}
