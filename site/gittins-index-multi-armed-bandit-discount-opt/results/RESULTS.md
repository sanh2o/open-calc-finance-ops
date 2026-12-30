# Results — Explore vs. Exploit Bonus: How Future Horizon Sets Optimal Curiosity Value

Using a UCB / Gittins-style exploration bonus 18·√(ln(H)/n), a fresh arm (n = 1 trial, H = 100 horizon) earns +38.6 pp curiosity bonus (index 88.6) — and even at n = 4 earns +19.3 pp, beating a proven 60% safe bet from a 50% mean!

- Study ID: Tier 3 #1639 (gittins-index-multi-armed-bandit-discount-opt)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Stylized constant c = 18 illustrates UCB scaling rather than computing exact discounted Gittins DP tables.
