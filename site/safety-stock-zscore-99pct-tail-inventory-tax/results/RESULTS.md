# Results — Safety Stock Cliff: Why 99.9% Costs Double 95%

Safety stock grows with the normal tail z-score: 90% needs 1.28σ, 95% needs 1.64σ, 99% needs 2.33σ, and 99.9% explodes to 3.09σ — nearly DOUBLE the buffer of 95% just to chase the last 4.9%!

- Study ID: Tier 3 #833 (safety-stock-zscore-99pct-tail-inventory-tax)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes i.i.d. normal demand and fixed deterministic lead time; variable supplier delays add σ_L²·μ_d² terms.
- Does not account for correlated global shocks where pooling loses independence.
