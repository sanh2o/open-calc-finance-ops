export function compute({ kappa = 0.5, thetaPct = 4.0, sigPct = 15 } = {}) {
  const k = Math.max(0.02, Number.isFinite(Number(kappa)) ? Number(kappa) : 0.5);
  const th = Math.max(0.005, (Number.isFinite(Number(thetaPct)) ? Number(thetaPct) : 4.0) / 100);
  const s = Math.max(0.01, (Number.isFinite(Number(sigPct)) ? Number(sigPct) : 15) / 100);
  const fellerRatio = (2 * k * th) / (s * s);
  const maxSafeSigPct = Math.sqrt(2 * k * th) * 100;
  const dof = 2 * fellerRatio; // chi-square degrees of freedom = 4*k*th / s^2
  return { fellerRatio, maxSafeSigPct, dof, safe: fellerRatio >= 1 - 1e-12 ? 1 : 0 };
}
