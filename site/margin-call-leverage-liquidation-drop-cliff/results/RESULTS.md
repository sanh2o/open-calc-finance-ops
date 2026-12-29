# Results — Margin Call Liquidation Math: Why 5× Leverage Dies on an 11% Dip and 10× Dies on a 5% Wick

Under standard US Reg-T 2× margin (25% maintenance), a 33.3% drop triggers a forced margin call — while 5× leverage (10% maintenance) liquidates on an 11.1% pullback and 20× futures/crypto leverage (2.5% maintenance) blows up on a routine 2.6% intraday wick!

- Study ID: Tier 3 #1333 (margin-call-leverage-liquidation-drop-cliff)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Excludes margin loan interest accrual, liquidation penalty fees (0.5–2%), and overnight price gaps that skip past the margin-call trigger into negative equity.
- Assumes single-asset isolated margin rather than cross-margined multi-asset portfolios.
