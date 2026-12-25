# Results — Sharpe Ratio Noise: Years Needed to Prove Skill

Standard error of an annualized Sharpe ratio is ~1 / √T! Proving SR > 0 at 95% one-sided confidence (z = 1.645) takes T = (z / SR)² years: 10.8 years for SR = 0.50, 43 years for SR = 0.25, and 173 years for SR = 0.125!

- Study ID: Tier 3 #835 (sharpe-ratio-years-needed-to-prove-skill)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Ignores fat tails, negative skewness (short-vol funds), and multiple-testing selection bias.
- Market regimes shift over multi-decade horizons — stationarity rarely holds for 40 years.
