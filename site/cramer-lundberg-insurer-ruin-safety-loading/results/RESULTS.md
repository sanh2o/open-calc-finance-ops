# Results — Cramér–Lundberg Insurer Ruin: How Cutting Premium Margin 10% Explodes Insolvency Risk

For exponential claims averaging $10k with initial surplus $100k, charging a 5% loading (θ = 0.05) leaves a terrifying 59.2% lifetime ruin chance! Raising safety loading to 20% (θ = 0.20) slashes ruin 3.7× to 15.7% — and doubling surplus to $200k drops it further to 3.0%!

- Study ID: Tier 3 #1432 (cramer-lundberg-insurer-ruin-safety-loading)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Exponential claims omit fat-tailed hurricanes/earthquakes where the Lundberg adjustment coefficient R does not exist.
- Ignores investment income earned on reserve float.
