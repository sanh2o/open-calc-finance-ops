# Results — Two-Sided Marketplaces: The Cold-Start Match Cliff

Under random matching P(match) = 1 − (1 − p)^(B·S), cutting supply in half across sparse neighborhoods triggers a vicious death spiral: wait times jump, riders churn, driving supply down further — collapsing matches far faster than linearly!

- Study ID: Tier 3 #840 (two-sided-marketplace-liquidity-match-cliff)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes homogeneous match probability p; real marketplaces feature strong ranking, popularity skew, and price clearing.
- Static snapshot; excludes dynamic churn feedback loops across consecutive days.
