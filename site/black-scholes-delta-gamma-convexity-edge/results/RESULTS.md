# Results — Black–Scholes Options: Convexity, Gamma & Put–Call Parity

Positive Gamma bends an option’s payoff upward like a smile! On an ATM 3-month call ($100 stock, 25% vol, 4% risk-free), a +10% jump adds +$7.12 while a −10% drop loses only −$3.76 — paying theta rent every day for that curve!

- Study ID: Tier 3 #939 (black-scholes-delta-gamma-convexity-edge)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes constant volatility and log-normal returns without jumps or volatility smiles.
- Valid strictly for European-style no-dividend contracts.
