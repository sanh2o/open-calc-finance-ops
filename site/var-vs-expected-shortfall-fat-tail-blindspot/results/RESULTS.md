# Results — VaR vs. Expected Shortfall: What Value-at-Risk Hides Past 99%

Under a gentle Normal bell curve, 99% ES is just 1.15× VaR (2.67σ vs 2.33σ). Switch to a fat-tailed Student-t(df = 3) crash distribution and 99% ES jumps far higher — exposing catastrophic losses VaR refuses to look at!

- Study ID: Tier 3 #1034 (var-vs-expected-shortfall-fat-tail-blindspot)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 5

## What This Calculation Cannot Say
- Real portfolio returns blend regime switches, liquidity freezes, and correlation spikes during panics.
- Pareto ratio holds asymptotically past a high threshold.
