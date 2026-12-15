<!-- pairrun -->
## pairrun · ⚠️ 24 warnings · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 30× | 31× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/home-tab-atom-CBAS_rBM.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/home-tab-atom-CBAS_rBM.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 64× | 70× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-frame-BGWS_TVB.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/calendar-frame-BGWS_TVB.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/comment-actions-DJJfOp-g.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/comment-actions-DJJfOp-g.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-editor-BObhCkBJ.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/excalidraw-editor-BObhCkBJ.js` | Not compressed |

…and 35 more in the raw results.

ℹ️ FCP in "search" fell with run order on base only (τ −0.51), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | long-page | TTFB | +3% (±0 ms) (−9% … +14%) | 27.8% |
| ✅ | long-page | Main-thread CPU | −1% (−10 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 155–162 → 154–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−9 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −2% (−10 ms) (−5% … ±0%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −23% (−77 ms) (−35% … −2%) | 34.9% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +2% (+8 ms) (+1% … +4%) | 10.0% |
| ✅ | search | TTFB | −5% (±0 ms) (−12% … ±0%) | 10.6% |
| ✅ | search | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +10% (+16 ms) (+3% … +23%) | 24.5% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–94 → 91–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a7a1ac782a37411615de1841ebc1cc374ca98c25` at merge base `a7a1ac7`; PR: `81f8f644186b80327413a6dfa5ec55466826ecf7` at `81f8f64`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 129 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 57 s · raw samples: `result.json in the pairrun-results artifact`
</details>
