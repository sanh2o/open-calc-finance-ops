export function compute({ parallelTracks, singleOnTimePct, baseDays }) {
  const k = Math.max(1, Math.min(20, Math.round(Number(parallelTracks))));
  const p = Math.max(0.20, Math.min(0.99, Number(singleOnTimePct) / 100));
  const D = Math.max(10, Number(baseDays));
  const jointOnTimeProb = Math.pow(p, k);
  const reqTrackProb80 = Math.pow(0.80, 1 / k);
  // Standard normal CDF & inverse via Acklam/erf approx; track std dev = 15% of baseDays
  const erf = (x) => {
    const s = x < 0 ? -1 : 1, a = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * a);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
    return s * y;
  };
  const phi = (z) => 0.5 * (1 + erf(z / Math.SQRT2));
  // Bisection for z_p such that Phi(z_p) = p
  let lo = -4, hi = 4;
  for (let i = 0; i < 40; i++) {
    const m = 0.5 * (lo + hi);
    if (phi(m) < p) lo = m; else hi = m;
  }
  const zp = 0.5 * (lo + hi);
  const sigma = 0.15 * D;
  const mu = D - zp * sigma;
  // Exact expected max of k i.i.d. Normal(mu, sigma): E[max] = mu + sigma * E[max Z_1..Z_k]
  // Using E[max Z] = integral_{-5}^{6} (1 - Phi(z)^k) dz - 5
  const zLo = -5, zHi = 6, steps = 220, dz = (zHi - zLo) / steps;
  let integ = 0;
  for (let i = 0; i < steps; i++) {
    const z = zLo + (i + 0.5) * dz;
    integ += (1 - Math.pow(phi(z), k)) * dz;
  }
  const eMaxZ = zLo + integ;
  const expectedDays = mu + sigma * eMaxZ;
  const expectedSlipDays = expectedDays - mu;
  const overrunVsDeadline = Math.max(0, expectedDays - D);
  return { jointOnTimeProb, expectedDays, expectedSlipDays, overrunVsDeadline, reqTrackProb80 };
}
