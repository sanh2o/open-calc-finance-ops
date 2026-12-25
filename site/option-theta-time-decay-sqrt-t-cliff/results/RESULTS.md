# Results — Option Time Decay: Why the Final 30 Days Evaporate

Black-Scholes ATM option value scales as √T (not T!), so daily theta bleed accelerates as −1 / √T! The final 30 days of a 360-day option shed 28.9% of total premium — 3.5× faster than linear!

- Study ID: Tier 3 #836 (option-theta-time-decay-sqrt-t-cliff)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Applies strictly at-the-money with r = q = 0; deep OTM/ITM options have different theta peaks.
- Ignores volatility smile, event jumps (earnings), and bid-ask spreads.
