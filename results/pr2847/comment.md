<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ LCP in "long-page" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "long-page" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "long-page" fell with run order on base only (τ −0.57), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "page-tree" fell with run order on base only (τ −0.67), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "page-tree" fell with run order on base only (τ −0.61), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "page-tree" fell with run order on base only (τ −0.53), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "search" fell with run order on base only (τ −0.49), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | long-page | TTFB | +3% (±0 ms) (−6% … +9%) | 13.2% |
| ✅ | long-page | Main-thread CPU | +1% (+11 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | long-page | Requests in all | 215, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 153–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +2% (+13 ms) (±0% … +4%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +3% (+8 ms) (−1% … +7%) | 10.0% |
| ✅ | page-tree | TTFB | −6% (±0 ms) (−12% … ±0%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | −1% (−6 ms) (−3% … +2%) | 5.0% |
| ✅ | page-tree | Server CPU | −1% (−2 ms) (−3% … +2%) | 22.2% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–89 → 85–88, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | search | TTFB | −3% (±0 ms) (−8% … +3%) | 10.0% |
| ✅ | search | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Server CPU | −4% (−5 ms) (−8% … −1%) | 10.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 90–94 → 89–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `722cc7c72f3c12dee5f0d8cf55de2677a2a0a2d8` at merge base `722cc7c`; PR: `28cb157320111f4d81c79e42d3b07212fa8b15b8` at `28cb157`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 127 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 14 s · raw samples: `result.json in the pairrun-results artifact`
</details>
