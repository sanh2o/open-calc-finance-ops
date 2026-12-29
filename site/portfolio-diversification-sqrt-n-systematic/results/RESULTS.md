# Results — Portfolio Diversification Wall: Why 25 Stocks Remove 96% of Diversifiable Variance

Markowitz's equal-weight variance law splits risk into diversifiable (1/N) plus undiversifiable market covariance ((1−1/N)·ρ): at typical 35% stock volatility and ρ = 0.25 correlation, 1 stock swings 35.0%, 25 stocks hit 18.5%, and even ∞ stocks hit a hard 17.5% wall!

- Study ID: Tier 3 #1238 (portfolio-diversification-sqrt-n-systematic)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Measures variance/volatility only; excludes return skewness where missing top-performing outliers creates terminal wealth dispersion.
- Assumes equal weights and uniform volatility; cap-weighted indexes concentrate heavily in mega-cap stocks.
