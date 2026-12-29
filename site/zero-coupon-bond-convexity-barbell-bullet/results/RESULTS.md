# Results — Bond Convexity & The Barbell Edge: Why Two Identical-Duration Portfolios Diverge

Bond prices curve upward as a convex function of yield: by Jensen's inequality, a 2y/18y barbell beats a duration-matched 10y bullet by +95 bps in a +200 bps rate spike AND by +145 bps in a −200 bps rally — winning in BOTH directions!

- Study ID: Tier 3 #1236 (zero-coupon-bond-convexity-barbell-bullet)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes parallel yield-curve shifts from a flat initial curve; real curve twists (steepening/flattening) can cause a barbell to underperform a bullet.
- Excludes initial yield give-up typically required to buy higher-convexity wings.
