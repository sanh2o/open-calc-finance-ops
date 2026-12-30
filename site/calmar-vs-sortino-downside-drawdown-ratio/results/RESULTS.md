# Results — Calmar vs. Sortino vs. Sharpe: Why Upside Booms Punish Classic Sharpe Ratios

An asymmetric strategy (12% return, 18% total σ, 8% downside σ, 15% max drawdown) scores a modest 0.44 Sharpe yet sparkles with a 1.00 Sortino and 0.80 Calmar!

- Study ID: Tier 3 #1536 (calmar-vs-sortino-downside-drawdown-ratio)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Max drawdown is sample-length dependent (longer histories naturally show deeper worst drawdowns).
- Does not adjust for serial autocorrelation in illiquid asset returns.
