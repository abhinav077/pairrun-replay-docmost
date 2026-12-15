<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | page-tree | TTFB | 2 ms | 2 ms | +9% (±0 ms) (±0% … +18%) | Inconclusive |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | long-page | TTFB | −2% (±0 ms) (−11% … +9%) | 13.6% |
| ✅ | long-page | Main-thread CPU | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | −1% (−2 ms) (−5% … +5%) | 11.4% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 155–161 → 155–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−4 ms) (−2% … ±0%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −2% (−4 ms) (−5% … +1%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (−1 ms) (−1% … +3%) | 5.0% |
| ✅ | page-tree | Server CPU | +1% (+3 ms) (−2% … +5%) | 15.3% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 84–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+4 ms) (−1% … +3%) | 10.0% |
| ✅ | search | TTFB | −5% (±0 ms) (−14% … +6%) | 19.4% |
| ✅ | search | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +1% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–95 → 91–95, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `8072c1d64af1c494d8e17e09868e25a59daa1af7` at merge base `8072c1d`; PR: `e19d5c4c0dba3225fd27f00f0c49bb201eb4c6ba` at `e19d5c4`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 15 s · raw samples: `result.json in the pairrun-results artifact`
</details>
