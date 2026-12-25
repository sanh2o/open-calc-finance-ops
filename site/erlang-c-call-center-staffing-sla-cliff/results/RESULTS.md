# Results — Erlang-C Staffing: Why One Extra Agent Saves a Call Center

Agner Erlang’s 1917 M/M/c formula powers every call center, ER desk, and cloud autoscaler! With traffic load a = 8 Erlangs, 9 agents leave ~60% waiting (mean wait ~2.3 min) — adding just 2 agents (11 total) slashes wait probability to ~16%!

- Study ID: Tier 3 #934 (erlang-c-call-center-staffing-sla-cliff)
- Bundled hub: sanh2o/open-calc-finance-ops
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Assumes infinite patience (no caller abandonment; Erlang-A adds balking).
- Assumes Poisson arrivals and exponential call durations.
