# Results — Bachelier (1900) Option Pricing: Why Negative Oil Forced CME Back to a 120-Year-Old Formula

For an at-the-money call (F = K = $20, σ_N = $15/yr, T = 0.25 yr), Bachelier's exact formula C = σ_N·√T / √(2π) prices the call at $2.99 — and keeps pricing cleanly even when futures crash to −$37!

- Study ID: Tier 3 #1540 (bachelier-vs-black-negative-oil-option-price)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Undiscounted forward option form (r = 0); ignores stochastic volatility smiles.
- Normal model assigns non-zero probability to negative values even when unwanted.
