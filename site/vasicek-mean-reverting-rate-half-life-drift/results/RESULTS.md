# Results — Vasicek Interest-Rate Half-Life: How Long Until a 7% Rate Shock Returns to Normal?

Under the exact Vasicek (1977) Ornstein–Uhlenbeck model, mean-reversion speed κ sets the half-life t_½ = ln(2)/κ: at slow κ = 0.15/yr, a 7% rate shock still sits at 5.25% after 4.6 years — whereas rapid κ = 0.60/yr pulls it halfway home in just 1.16 years!

- Study ID: Tier 3 #1434 (vasicek-mean-reverting-rate-half-life-drift)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Gaussian Vasicek shocks allow negative interest rates (useful in Europe/Japan 2014–2021, less realistic in high-inflation regimes).
- Assumes constant neutral rate θ; structural productivity or debt shifts move θ over decades.
