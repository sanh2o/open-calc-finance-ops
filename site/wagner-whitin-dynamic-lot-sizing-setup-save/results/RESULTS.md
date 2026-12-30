# Results — Wagner–Whitin Dynamic Lot Sizing: Exact DP Cost Savings Over Lot-for-Lot Ordering

Across a classic 6-period lumpy demand schedule [20, 50, 10, 80, 15, 60] (setup $100, hold $2/unit), lot-for-lot spends $600 — exact Wagner–Whitin DP cuts total cost 25% down to $450!

- Study ID: Tier 3 #1537 (wagner-whitin-dynamic-lot-sizing-setup-save)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes deterministic known demand and unlimited factory capacity per period.
- Fixed 6-period demand vector used for transparent comparison.
