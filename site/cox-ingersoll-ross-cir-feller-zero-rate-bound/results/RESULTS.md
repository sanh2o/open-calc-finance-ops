# Results — CIR Feller Condition (2κθ ≥ σ²): Exact Threshold Keeping Interest Rates Above Zero

Under exact Feller condition 2κθ / σ² ≥ 1.0, mean reversion κ = 0.50 to θ = 4.0% easily prevents zero-rate hits at σ = 10% (ratio 4.0!) — yet at σ = 25%, ratio plunges to 0.64 and rates slam straight into zero!

- Study ID: Tier 3 #1636 (cox-ingersoll-ross-cir-feller-zero-rate-bound)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Discrete Euler simulations can still cross zero numerically even when F > 1.
