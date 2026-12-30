# Results — Merton Distance-to-Default: Why Doubling Asset Volatility Jumps Default Odds 15×

For a 1-year bond with V/D = 1.50× and μ = 6%, a steady utility (σ = 20%) sits 2.23σ away from bankruptcy (1.30% default probability!). Double volatility to σ = 40% and DD collapses to 0.96σ — exploding 1-year default risk 12.9× to 16.8%!

- Study ID: Tier 3 #1431 (merton-structural-default-distance-sigma)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Gaussian log-asset diffusion understates sudden jump-to-default fraud and liquidity freezes.
- Treats all debt as one zero-coupon maturity T rather than a laddered bond schedule.
