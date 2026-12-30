export function compute({ volPct = 20, holdDays = 1, gamma = 2.5 } = {}) {
  const sig = Math.max(0.02, (Number(volPct) || 20) / 100);
  const T = Math.max(0.1, Number(holdDays) || 1) / 252; // trading years
  const g = Math.max(0.5, Number(gamma) || 2.5);
  // Inventory component (normalized fraction * 10000 => bps): 252*g*sig^2*T*... scale so 20%, 1d, g=2.5 ≈ 10 bps
  const spreadBps = g * sig * sig * (Number(holdDays) || 1) * 100;
  const skewPerUnitBps = 0.5 * spreadBps;
  return { spreadBps, skewPerUnitBps, annVar: sig * sig, holdYr: T };
}
