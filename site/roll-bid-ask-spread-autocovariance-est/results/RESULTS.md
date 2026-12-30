# Results — Roll's Bid–Ask Bounce Estimator: Measuring Hidden Trading Spreads From Prices Alone

Under Roll's (1984) exact identity S = 2·√(−Cov(Δp_t, Δp_{t−1})), a tiny −0.04 return autocovariance reveals a 40¢ effective bid–ask spread — even with zero quotes in sight!

- Study ID: Tier 3 #1532 (roll-bid-ask-spread-autocovariance-est)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes independent equal-probability buys and sells without informed order-flow autocorrelation.
- Often yields positive sample autocovariance in short equity windows.
