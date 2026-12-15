<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ LCP in "long-page" fell with run order on base only (τ −0.60), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "long-page" fell with run order on base only (τ −0.57), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "page-tree" fell with run order on base only (τ −0.60), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−4 ms) (−4% … ±0%) | 10.0% |
| ✅ | long-page | TTFB | +3% (±0 ms) (−4% … +11%) | 13.1% |
| ✅ | long-page | Main-thread CPU | ±0% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −1% (−2 ms) (−7% … +6%) | 17.3% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 155–162 → 155–161, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−8 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −3% (−9 ms) (−8% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | +3% (±0 ms) (−6% … +14%) | 14.1% |
| ✅ | page-tree | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −2% (−6 ms) (−26% … +1%) | 30.9% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +2% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | search | TTFB | −3% (±0 ms) (−12% … +11%) | 19.8% |
| ✅ | search | Main-thread CPU | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | search | Server CPU | +1% (+1 ms) (−6% … +9%) | 29.1% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–95 → 91–95, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `965eae439686ee1c2cfc31ab3b32ccbf09a4b8c0` at merge base `965eae4`; PR: `419eac94e242e1e27df87b47fd1c88681c1e8c87` at `419eac9`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 20 s · raw samples: `result.json in the pairrun-results artifact`
</details>
