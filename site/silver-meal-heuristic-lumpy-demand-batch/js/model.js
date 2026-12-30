export function compute({ setupCost = 100, holdCost = 2 } = {}) {
  const K = Math.max(10, Number(setupCost) || 100);
  const h = Math.max(0.2, Number(holdCost) || 2);
  const d = [20, 50, 10, 80, 15, 60];
  const n = d.length;
  // Exact Silver-Meal greedy pass
  let smCost = 0, orders = 0, i = 0;
  while (i < n) {
    orders++;
    let batchCost = K, bestAvg = K, k = 1;
    while (i + k < n) {
      const nextCost = batchCost + h * d[i + k] * k;
      const nextAvg = nextCost / (k + 1);
      if (nextAvg <= bestAvg) { batchCost = nextCost; bestAvg = nextAvg; k++; }
      else break;
    }
    smCost += batchCost;
    i += k;
  }
  // Exact Wagner-Whitin DP for gap comparison
  const dp = new Array(n + 1).fill(Infinity); dp[0] = 0;
  for (let t = 1; t <= n; t++) {
    for (let j = 1; j <= t; j++) {
      let hold = 0;
      for (let m = j + 1; m <= t; m++) hold += h * d[m - 1] * (m - j);
      dp[t] = Math.min(dp[t], dp[j - 1] + K + hold);
    }
  }
  const optCost = dp[n];
  const gapPct = ((smCost - optCost) / optCost) * 100;
  return { smCost, optCost, gapPct: gapPct === 0 ? 0 : gapPct, orders };
}
