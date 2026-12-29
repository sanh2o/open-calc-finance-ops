# Results — Bond Duration Immunization: How Price Loss and Coupon Reinvestment Cancel Out

When you match a bond's Macaulay Duration to your investment horizon H (say 7.4 years for a 10-year 6% bond), a +200 bps rate jump hurts exit price by −$130 but boosts reinvested coupon interest by +$133 — cancelling out to +0.3% net convexity gain!

- Study ID: Tier 3 #1134 (bond-immunization-reinvestment-price-hedge)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Protects only against parallel flat-curve yield shifts, not steepening or twisting curves.
- Assumes zero default risk and frictionless coupon reinvestment.
