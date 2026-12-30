export function compute({ setupCost = 100, holdCost = 2 } = {}) {
  const K = Math.max(10, Number(setupCost) || 100);
  const h = Math.max(0.2, Number(holdCost) || 2);
  const d = [20, 50, 10, 80, 15, 60];
  const n = d.length;
  // Exact Wagner-Whitin forward DP
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let t = 1; t <= n; t++) {
    for (let j = 1; j <= t; j++) {
      let hold = 0;
      for (let m = j + 1; m <= t; m++) hold += h * d[m - 1] * (m - j);
      dp[t] = Math.min(dp[t], dp[j - 1] + K + hold);
    }
  }
  const optCost = dp[n];
  const lflCost = n * K;
  let oneBatchHold = 0;
  for (let m = 2; m <= n; m++) oneBatchHold += h * d[m - 1] * (m - 1);
  const oneBatchCost = K + oneBatchHold;
  const savedPct = ((lflCost - optCost) / lflCost) * 100;
  return { optCost, lflCost, oneBatchCost, savedPct };
}
