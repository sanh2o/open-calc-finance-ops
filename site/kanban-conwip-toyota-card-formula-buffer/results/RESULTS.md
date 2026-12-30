# Results — Toyota Kanban Card Math: Why Doubling Lead Time Doubles Hidden Factory Inventory

Under Toyota's Kanban formula K = ⌈D · L · (1 + α) / C⌉, supplying 200 units/day with a 1.5-day replenishment cycle, 15% safety buffer, and 25-unit bins demands 14 circulating cards (350 units WIP). Slashing lead time to 0.5 days drops inventory straight to 5 bins (125 units, −64% cash locked)!

- Study ID: Tier 3 #1436 (kanban-conwip-toyota-card-formula-buffer)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes relatively steady demand D; violent seasonal spikes require periodic card recalculation.
- Does not optimize container size C against material-handling trip frequency.
