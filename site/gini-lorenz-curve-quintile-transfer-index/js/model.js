export function compute({ q1Pct, q5Pct, skewMid }) {
  const q1 = Math.max(1, Math.min(20, Number(q1Pct)));
  const q5 = Math.max(20, Math.min(75, Number(q5Pct)));
  const sk = Math.max(0.7, Math.min(1.6, Number(skewMid)));
  const rem = Math.max(5, 100 - q1 - q5);
  // 3 middle quintiles weighted smoothly
  const w2 = 1 / sk, w3 = 1.0, w4 = sk;
  const ws = w2 + w3 + w4;
  const qs = [q1, rem * (w2 / ws), rem * (w3 / ws), rem * (w4 / ws), q5];
  // Piecewise-linear trapezoidal area under Lorenz curve
  let cum = 0, area = 0, robinHood = 0;
  for (let i = 0; i < 5; i++) {
    const prev = cum;
    cum += qs[i] / 100;
    area += 0.2 * (prev + cum) / 2;
    robinHood += Math.max(0, qs[i] - 20);
  }
  const gini = Math.max(0, Math.min(1, 1 - 2 * area));
  const palmRatio = q5 / Math.max(0.1, q1);
  return { gini, robinHoodPct: robinHood, palmRatio, lorenzArea: area };
}
