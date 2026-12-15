<!-- pairrun -->
## pairrun · ⚠️ 10 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/comment-actions-Brdqmnnw.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/comment-actions-Brdqmnnw.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/page-C_iG-uWK.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/page-C_iG-uWK.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/property-converting-DtvveVHP.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/property-converting-DtvveVHP.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/property-type.:hash.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/property-type.:hash.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/wall-clock-CUxXBsIo.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/wall-clock-CUxXBsIo.js` | Not compressed |

…and 10 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−3 ms) (−4% … +2%) | 10.0% |
| ✅ | long-page | TTFB | +2% (±0 ms) (−16% … +17%) | 32.2% |
| ✅ | long-page | Main-thread CPU | −2% (−26 ms) (−4% … ±0%) | 5.0% |
| ✅ | long-page | Server CPU | −12% (−55 ms) (−26% … ±0%) | 19.3% |
| ✅ | long-page | Requests in all | 209 → 206 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 151–158 → 149–157, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−3% … +5%) | 10.0% |
| ✅ | page-tree | TTFB | +6% (±0 ms) (−8% … +25%) | 29.6% |
| ✅ | page-tree | Main-thread CPU | +1% (+8 ms) (±0% … +4%) | 5.0% |
| ✅ | page-tree | Requests in all | 71 → 70 (see the table above) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +2% (+10 ms) (±0% … +4%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +4% (+10 ms) (−2% … +8%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−9% … +15%) | 21.2% |
| ✅ | search | Main-thread CPU | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | search | Server CPU | +3% (+5 ms) (−30% … +53%) | 64.9% |
| ✅ | search | Requests in all | 72 → 71 (see the table above) | any change in every run |
| ✅ | search | Queries in all | 88–97 → 88–97, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `6dbef614e580ffeca46c04c92bfc256131952a2a` at merge base `6dbef61`; PR: `9accee53458291c51c47399e18e490f29bc24038` at `9accee5`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 12 s · raw samples: `result.json in the pairrun-results artifact`
</details>
