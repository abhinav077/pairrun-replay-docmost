<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | search | Server CPU | 217 ms | 236 ms | +6% (+12 ms) (−20% … +51%) | Inconclusive |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | long-page | TTFB | +6% (±0 ms) (−6% … +20%) | 20.1% |
| ✅ | long-page | Main-thread CPU | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −2% (−9 ms) (−21% … +33%) | 38.8% |
| ✅ | long-page | Requests in all | 215, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 152–158 → 149–157, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−5% … +3%) | 10.0% |
| ✅ | page-tree | TTFB | −7% (±0 ms) (−16% … +2%) | 15.3% |
| ✅ | page-tree | Main-thread CPU | ±0% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | page-tree | Server CPU | +1% (+1 ms) (−33% … +22%) | 51.7% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 84–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+6 ms) (±0% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+3 ms) (−2% … +5%) | 10.0% |
| ✅ | search | TTFB | +7% (±0 ms) (−10% … +33%) | 49.8% |
| ✅ | search | Main-thread CPU | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–96 → 87–97, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f4b58c0f66c057ed7f787a5d72eb72eeacb09463` at merge base `f4b58c0`; PR: `be96ab4ae76cd04d27980f6026f8c1fcc9ef1183` at `be96ab4`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 15 s · raw samples: `result.json in the pairrun-results artifact`
</details>
