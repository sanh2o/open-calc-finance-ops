export function compute({ years = 10, volPct = 1.5, baseRatePct = 5 } = {}) {
  const T = Math.max(0.5, Math.min(40, Number.isFinite(Number(years)) ? Number(years) : 10));
  const sig = Math.max(0, (Number.isFinite(Number(volPct)) ? Number(volPct) : 1.5) / 100);
  const r = Math.max(0.01, (Number.isFinite(Number(baseRatePct)) ? Number(baseRatePct) : 5) / 100);
  // Exact Ho-Lee convexity term in log-bond price: + sigma^2 * T^3 / 6
  const convLog = (sig * sig * T * T * T) / 6;
  const flatPrice = 100 * Math.exp(-r * T);
  const hlPrice = 100 * Math.exp(-r * T + convLog);
  const boostPct = (Math.exp(convLog) - 1) * 100;
  const yieldDropBps = (convLog / T) * 10000;
  return { flatPrice, hlPrice, boostPct, yieldDropBps };
}
