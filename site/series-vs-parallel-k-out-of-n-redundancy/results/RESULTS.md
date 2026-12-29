# Results — Series vs. k-out-of-n Redundancy: Why 20 Good Parts Fail, While 1 Twin Saves You

Reliability multiplies down in series (0.95¹⁰ = 59.9%) yet failure probabilities multiply down in parallel (1 − 0.05² = 99.75%): adding just ONE backup twin cuts outage risk 20×, and 2-of-3 majority voting jumps a 90% sensor to 97.2%!

- Study ID: Tier 3 #1234 (series-vs-parallel-k-out-of-n-redundancy)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes statistically independent component failures; shared power, software bugs, or extreme weather create correlated common-cause outages.
- Does not model voter/switch failure probability or active repair during operation.
