<!-- pairrun -->
## pairrun · ❔ 3 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | page-tree | LCP | 560 ms | 582 ms | +4% (+22 ms) (+2% … +5%) | Inconclusive |
| ❔ | page-tree | FCP | 286 ms | 302 ms | +6% (+18 ms) (+1% … +11%) | Inconclusive |
| ❔ | page-tree | Server CPU | 291 ms | 296 ms | −2% (−5 ms) (−5% … +51%) | Inconclusive |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−10% … +13%) | 17.5% |
| ✅ | long-page | Main-thread CPU | −2% (−31 ms) (−4% … −1%) | 5.0% |
| ✅ | long-page | Server CPU | +3% (+8 ms) (−1% … +7%) | 10.7% |
| ✅ | long-page | Requests in all | 228, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 129–137 → 132–139, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | TTFB | +2% (±0 ms) (−10% … +11%) | 23.7% |
| ✅ | page-tree | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | Requests in all | 74, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 71–75 → 72–76, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−4% … +2%) | 10.0% |
| ✅ | search | TTFB | +6% (±0 ms) (−9% … +23%) | 25.2% |
| ✅ | search | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Server CPU | −3% (−3 ms) (−10% … +2%) | 21.8% |
| ✅ | search | Requests in all | 75, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 75–80 → 78–81, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a9ca30bbe9e3c2f8f75800a5842f208b0a53f9b7` at merge base `a9ca30b`; PR: `a31949ebf475a1f524412cb5669f11e086d65c0c` at `a31949e`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 6 s · raw samples: `result.json in the pairrun-results artifact`
</details>
