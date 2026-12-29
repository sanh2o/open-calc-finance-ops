# Results — Spare-Parts (S−1, S) Poisson Math: Why 99.5% Aircraft Uptime Costs 3× the Spares

By Palm's Theorem, units in repair follow an exact Poisson(μ) distribution: at μ = 1.0 expected engine in repair, holding 1 spare covers only 36.8% of breakdowns (63.2% AOG risk!), holding 2 covers 73.6%, and reaching 99.6% protection requires FIVE idle spares!

- Study ID: Tier 3 #1231 (spare-parts-poisson-s-minus-1-aog-risk)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes Poisson failure arrivals and ample repair-shop capacity (M/G/∞); shop bottlenecks lengthen queue time under surge failures.
- Excludes cannibalization of grounded aircraft and lateral transshipment between hubs.
