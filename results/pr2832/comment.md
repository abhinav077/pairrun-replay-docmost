<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | long-page | Server CPU | 267 ms | 280 ms | +3% (+9 ms) (−1% … +23%) | Inconclusive |

ℹ️ LCP in "page-tree" fell with run order on PR only (τ −0.53), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "page-tree" fell with run order on PR only (τ −0.60), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "search" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−2% … +2%) | 10.0% |
| ✅ | long-page | TTFB | +3% (±0 ms) (−7% … +18%) | 38.5% |
| ✅ | long-page | Main-thread CPU | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 157–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−6 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −3% (−8 ms) (−8% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−11% … +13%) | 16.5% |
| ✅ | page-tree | Main-thread CPU | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −1% (−2 ms) (−38% … +3%) | 47.2% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 87–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−2 ms) (−4% … +2%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−12% … +8%) | 24.8% |
| ✅ | search | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | search | Server CPU | −4% (−5 ms) (−15% … +3%) | 25.3% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–95 → 91–95, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `d572fa8cbe8778e6e3e29727ef6b752f53fd6bf8` at merge base `d572fa8`; PR: `490994c54d5ff5efd78816d3cf531475a1d3b169` at `490994c`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 40 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 8 min 50 s · raw samples: `result.json in the pairrun-results artifact`
</details>
