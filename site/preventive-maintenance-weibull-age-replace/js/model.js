export function compute({ beta, etaHrs, failCostRatio }) {
  const b = Math.max(0.8, Math.min(6.0, Number(beta)));
  const eta = Math.max(100, Number(etaHrs));
  const cf = Math.max(1.1, Math.min(20, Number(failCostRatio)));
  // Lanczos Gamma(1 + 1/b) for exact Weibull MTTF
  const gamma = (z) => {
    const g = 7, p = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    let x = p[0];
    const zm = z - 1;
    for (let i = 1; i < g + 2; i++) x += p[i] / (zm + i);
    const t = zm + g + 0.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, zm + 0.5) * Math.exp(-t) * x;
  };
  const mttf = eta * gamma(1 + 1 / b);
  const rtfRatePer1k = (cf / mttf) * 1000;
  // Exact cost rate for age-replacement interval T using 60-step midpoint integral of R(t)
  const costRate = (T) => {
    const steps = 60, dt = T / steps;
    let integ = 0;
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) * dt;
      integ += Math.exp(-Math.pow(t / eta, b)) * dt;
    }
    const R = Math.exp(-Math.pow(T / eta, b));
    return ((R + cf * (1 - R)) / integ) * 1000;
  };
  let bestRate = rtfRatePer1k;
  let bestAgeRatio = 3.0;
  if (b > 1.02) {
    for (let i = 1; i <= 150; i++) {
      const u = 0.05 + (2.5 * i) / 150;
      const cr = costRate(u * eta);
      if (cr < bestRate) {
        bestRate = cr;
        bestAgeRatio = u;
      }
    }
  }
  const savingsFrac = Math.max(0, 1 - bestRate / rtfRatePer1k);
  const optIntervalHrs = bestAgeRatio * eta;
  return { mttf, rtfRatePer1k, bestRate, optAgeRatio: bestAgeRatio, optIntervalHrs, savingsFrac };
}
