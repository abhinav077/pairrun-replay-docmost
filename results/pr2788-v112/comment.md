<!-- pairrun -->
## pairrun · ⚠️ 2 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/comment-actions-DirfzZyo.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/comment-actions-DirfzZyo.js` | Not compressed |
| ❔ | long-page | Server CPU | 439 ms | 448 ms | +3% (+15 ms) (−11% … +29%) | Inconclusive |
| ℹ️ | long-page · open long page | Requests | 95× | 93× | `GET /assets/:hash.js` | Fewer requests |

ℹ️ FCP in "page-tree" fell with run order on PR only (τ −0.53), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +2% (+4 ms) (−3% … +4%) | 10.0% |
| ✅ | long-page | TTFB | +6% (±0 ms) (−10% … +31%) | 31.7% |
| ✅ | long-page | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Requests in all | 211 → 210 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 150–158 → 151–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−2% … +6%) | 10.0% |
| ✅ | page-tree | TTFB | −3% (±0 ms) (−9% … +3%) | 11.7% |
| ✅ | page-tree | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | +3% (+4 ms) (−12% … +38%) | 48.3% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−2 ms) (−4% … +2%) | 10.0% |
| ✅ | search | TTFB | −4% (±0 ms) (−16% … +9%) | 35.9% |
| ✅ | search | Main-thread CPU | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Server CPU | −4% (−7 ms) (−40% … +45%) | 72.6% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–97 → 88–98, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5ed8425e273c111c4bf289ed6e9cd1ede2d9ce06` at merge base `5ed8425`; PR: `7b71a3ce19c5443a97807ff70c0f89eb3c50edae` at `7b71a3c`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 21 s · raw samples: `result.json in the pairrun-results artifact`
</details>
