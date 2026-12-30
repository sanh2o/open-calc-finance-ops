# Results — Garman–Klass Volatility: Extracting 7.4× More Signal From OHLC Bars Than Closes Alone

Using daily Open–High–Low–Close bars, Garman–Klass (1980) achieves 7.4× lower estimation variance than close-to-close — equivalent to getting 7.4 years of clean volatility precision from just 1 year of data!

- Study ID: Tier 3 #1535 (garman-klass-ohlc-volatility-estimator-gain)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes zero overnight jump (Yang–Zhang extends Garman–Klass to handle overnight gaps).
- Discrete trading ticks slightly bias observed High–Low range downward.
