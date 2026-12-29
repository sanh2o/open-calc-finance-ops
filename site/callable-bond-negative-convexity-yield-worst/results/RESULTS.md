# Results — Callable Bonds & Negative Convexity: Why Falling Interest Rates Cap Your Upside at Par

When rates drop from 6.5% to 3.5%, a non-callable 20-year bond surges to $1,429 (+42.9%), while an identical bond callable in 2 years caps out at $1,057 (+5.7%) — erasing $372 of upside per $1,000 bond, while still suffering the FULL −19.2% crash if rates rise to 8.5%!

- Study ID: Tier 3 #1334 (callable-bond-negative-convexity-yield-worst)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Deterministic yield-to-worst envelope excludes stochastic interest-rate volatility option value (which pushes actual market callable prices slightly below min(PV_mat, PV_call) near par).
- Assumes a par call price of $1,000 without make-whole call premiums.
