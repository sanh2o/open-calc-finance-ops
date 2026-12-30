# Results — VaR vs. Expected Shortfall (CVaR): Seeing Past the 99% Cliff

For a $1M daily-volatility portfolio at 99% confidence, Gaussian VaR reads $2.33M — yet Expected Shortfall (CVaR) reveals the worst 1% days average $2.67M (+14.6% worse, and far higher with fat tails!)

- Study ID: Tier 3 #1733 (gaussian-var-vs-cvar-expected-shortfall-tail)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Gaussian tails severely understate crisis kurtosis in real equities and credit.
