# Results — 3× Daily Leveraged ETF Volatility Decay: How a Flat Market With 40% Vol Erases 39% of Capital

Because daily rebalancing compounds variance as −½·L(L−1)·σ², a 3× ETF suffers 6× the volatility drag of the index: in a flat 0% market with 40% volatility (plus 2% swap/expense cost), $10,000 shrinks to $6,065 (−39.3%) — and even a +15% bull year loses −7.8%!

- Study ID: Tier 3 #1332 (leveraged-etf-3x-volatility-decay-whipsaw)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Uses continuous-time Itô approximation; discrete daily jumps during extreme 15%+ single-day crashes can trigger even steeper decay or fund termination.
- Assumes constant 1% financing+expense spread per borrowed turn; high short-term interest rates (5%+) add ~10%/yr drag on a 3× fund.
