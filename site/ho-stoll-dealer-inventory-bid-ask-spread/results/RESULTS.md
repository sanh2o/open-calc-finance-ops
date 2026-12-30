# Results — Ho–Stoll Inventory Spread: Why Volatility Quadratically Widens Market-Maker Quotes

When dealer inventory risk adds γ·σ²·T, doubling stock volatility from 20% to 40% quadruples the required inventory spread — jumping from 10 bps to 40 bps automatically!

- Study ID: Tier 3 #1534 (ho-stoll-dealer-inventory-bid-ask-spread)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Pure inventory term excluding order-arrival intensity κ and adverse selection.
- Scaled for bps clarity around a 20%-vol, 1-day baseline.
