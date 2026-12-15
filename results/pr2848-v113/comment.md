<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | long-page | TTFB | 2 ms | 2 ms | +7% (±0 ms) (−1% … +16%) | Inconclusive |
| ❔ | long-page | Server CPU | 292 ms | 286 ms | +2% (+6 ms) (−2% … +13%) | Inconclusive |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (±0% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | long-page | Main-thread CPU | −1% (−15 ms) (−3% … ±0%) | 5.0% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–161 → 157–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −3% (−16 ms) (−5% … −1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −4% (−12 ms) (−9% … ±0%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−14% … +6%) | 16.5% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (±0% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −1% (−2 ms) (−35% … +2%) | 28.1% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | search | TTFB | −2% (±0 ms) (−10% … +14%) | 18.4% |
| ✅ | search | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +7% (+8 ms) (+3% … +12%) | 16.5% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 92–94 → 91–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a7a1ac782a37411615de1841ebc1cc374ca98c25` at merge base `a7a1ac7`; PR: `81f8f644186b80327413a6dfa5ec55466826ecf7` at `81f8f64`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 15 s · raw samples: `result.json in the pairrun-results artifact`
</details>
