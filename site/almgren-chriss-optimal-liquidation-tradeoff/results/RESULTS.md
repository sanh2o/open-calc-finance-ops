# Results — Almgren–Chriss Execution: Why Selling a Giant Stock Block Too Fast OR Too Slow Hurts

Dumping 1M shares ($100/sh) over 1 day creates steep temporary impact, stretching to 5 days slashes impact cost 5× while multiplying timing-risk variance 5× — pinpointing optimal horizon T* = √(η / (λ·σ²))!

- Study ID: Tier 3 #1531 (almgren-chriss-optimal-liquidation-tradeoff)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- TWAP constant-rate schedule rather than hyperbolic-sine front-loaded optimal trajectory.
- Omits permanent price impact (which is schedule-invariant under linear impact).
