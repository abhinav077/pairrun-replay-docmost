<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (+1 ms) (−3% … +3%) | 10.0% |
| ✅ | long-page | TTFB | −3% (±0 ms) (−13% … +6%) | 36.8% |
| ✅ | long-page | Main-thread CPU | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | +6% (+23 ms) (−13% … +30%) | 30.2% |
| ✅ | long-page | Requests in all | 211, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 147–158 → 149–157, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−3 ms) (−6% … +4%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−4% … +5%) | 17.3% |
| ✅ | page-tree | Main-thread CPU | +2% (+11 ms) (−1% … +4%) | 5.0% |
| ✅ | page-tree | Server CPU | +3% (+3 ms) (−16% … +11%) | 36.5% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 81–87 → 81–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +2% (+4 ms) (−2% … +6%) | 10.0% |
| ✅ | search | TTFB | −17% (±0 ms) (−34% … ±0%) | 33.8% |
| ✅ | search | Main-thread CPU | +2% (+11 ms) (−1% … +5%) | 5.0% |
| ✅ | search | Server CPU | −3% (−4 ms) (−8% … +2%) | 19.8% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–97 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `57dbbccddba76789b1dd6b402704720b200d4951` at merge base `57dbbcc`; PR: `66ca23b8e249d9cff8273e80a08fa4fd094a0441` at `66ca23b`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 139 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 33 s · raw samples: `result.json in the pairrun-results artifact`
</details>
