# Results — Intermittent Demand Forecasting Bias: Why Exponential Smoothing Over-Orders +124%

When an item sells once every p = 10 weeks, SES decays during the 9 zero weeks then spikes right when an order lands — producing an exact +124% over-forecast at α = 0.20 right at the moment your ERP triggers a replenishment purchase!

- Study ID: Tier 3 #1240 (croston-intermittent-demand-stockout-bias)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Uses exact deterministic inter-arrival period p; under stochastic geometric arrivals, Syntetos & Boylan (2005) apply an extra (1 − α/2) SBA debiasing factor.
- Assumes stationary demand without obsolescence or trend.
