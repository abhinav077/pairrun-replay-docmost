<!-- pairrun -->
## pairrun · ⚠️ 85 warnings · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 25× | 30× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/api-error-DipwHvWf.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/axios-BeJbXFpf.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/current-user-atom-CcREWLAM.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/get-initials-color-CrzIMnoF.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index-DqqHZkbp.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/index-DqqHZkbp.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index.esm-ZlNxcwqY.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/index.esm-ZlNxcwqY.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-archived-notice-DbTi_Yui.js` | New request |

…and 152 more in the raw results.

ℹ️ LCP in "page-tree" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | long-page | TTFB | −3% (±0 ms) (−8% … +6%) | 15.2% |
| ✅ | long-page | Main-thread CPU | +1% (+15 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −2% (−5 ms) (−6% … +1%) | 10.0% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 155–162 → 153–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −4% (−23 ms) (−6% … −2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −7% (−20 ms) (−11% … −3%) | 10.0% |
| ✅ | page-tree | TTFB | −3% (±0 ms) (−11% … +6%) | 12.6% |
| ✅ | page-tree | Main-thread CPU | +2% (+10 ms) (−2% … +5%) | 5.0% |
| ✅ | page-tree | Server CPU | ±0% (±0 ms) (−25% … +3%) | 28.1% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 84–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | search | TTFB | −3% (±0 ms) (−8% … +4%) | 10.8% |
| ✅ | search | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | search | Server CPU | +1% (+1 ms) (−2% … +11%) | 23.7% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 89–94 → 89–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `8072c1d64af1c494d8e17e09868e25a59daa1af7` at merge base `8072c1d`; PR: `e19d5c4c0dba3225fd27f00f0c49bb201eb4c6ba` at `e19d5c4`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 133 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 15 s · raw samples: `result.json in the pairrun-results artifact`
</details>
