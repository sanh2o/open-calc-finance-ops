# Results — Constant-Product AMMs (x·y=k): The Exact Impermanent Loss Curve

Exact closed form IL(r) = 2√r / (1 + r) − 1! A 2× price swing triggers −5.72% impermanent loss; a 5× swing costs −25.46% — and remarkably, IL is 100% identical for 2× up AND 50% down!

- Study ID: Tier 3 #1033 (amm-constant-product-xyk-impermanent-loss)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Excludes accumulated LP trading fees, which can exceed IL on high-volume calm pairs.
- Concentrated liquidity (Uniswap v3) multiplies both fee yield and IL sharply.
