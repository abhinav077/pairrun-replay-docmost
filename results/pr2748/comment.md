<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | long-page | Server CPU | 424 ms | 462 ms | +5% (+22 ms) (−10% … +35%) | Inconclusive |

ℹ️ Environment drift: LCP in "long-page" fell with run order on both sides (τ −0.52 base, −0.54 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ TTFB in "long-page" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "search" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | long-page | TTFB | −3% (±0 ms) (−11% … +13%) | 22.9% |
| ✅ | long-page | Main-thread CPU | ±0% (−5 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | Requests in all | 205, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 150–158 → 149–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −2% (−14 ms) (−5% … ±0%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −5% (−14 ms) (−9% … −1%) | 10.0% |
| ✅ | page-tree | TTFB | +7% (±0 ms) (−8% … +21%) | 23.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (−1 ms) (−1% … ±0%) | 5.0% |
| 🟢 | page-tree | Server CPU | −35% (−61 ms) (−45% … −9%) | 37.7% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−9% … +11%) | 19.5% |
| ✅ | search | Main-thread CPU | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | search | Server CPU | −2% (−4 ms) (−40% … +37%) | 58.1% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–97 → 88–97, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1170243b60dc04bc4e7a5ebc59a17e01e894019c` at merge base `1170243`; PR: `9c5a19f38e5d9cafaa7754122974fff1cd1e85d8` at `9c5a19f`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 6 s · raw samples: `result.json in the pairrun-results artifact`
</details>
