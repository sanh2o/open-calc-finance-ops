# Results — Catastrophe Reinsurance Layer Math: Why Fat Tails Multiply Stop-Loss Rates 10×

Integrating Pareto survival P(X>x) = (x_m/x)^α across a $50M xs $50M layer gives exact expected loss $3.86M (7.72% pure Rate-on-Line) for fat-tailed catastrophe risk (α = 1.3) — TEN TIMES higher than the $0.39M (0.77% RoL) of a thinner α = 2.5 tail!

- Study ID: Tier 3 #1239 (insurance-reinsurance-stop-loss-layer-pricing)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Pure burning cost only; omits reinsurer capital cost, brokerage, and annual aggregate reinstatement clauses.
- Assumes single-parameter Type I Pareto tail; real perils often follow spliced lognormal-GPD distributions.
