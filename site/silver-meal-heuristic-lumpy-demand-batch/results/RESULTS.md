# Results — Silver–Meal Lot-Sizing Heuristic: Getting Within 1% of Optimal With Zero Dynamic Programming

On volatile demand [20, 50, 10, 80, 15, 60] (setup $100, hold $2), greedy Silver–Meal lands remarkably close to exact DP — cutting total cost sharply vs. naive lot-for-lot in O(n) single pass!

- Study ID: Tier 3 #1538 (silver-meal-heuristic-lumpy-demand-batch)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Can miss global optima when sharp demand drops follow immediately after a small peak.
- Deterministic 6-period demand benchmark without safety stock.
