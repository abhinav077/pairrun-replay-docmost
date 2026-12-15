<!-- pairrun -->
## pairrun · ⚠️ 23 warnings · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-BED-HxFP.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-BED-HxFP.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/comment-actions-CTWAtSlp.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/comment-actions-CTWAtSlp.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/diagram-actions-menu-BpobgzyI.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/diagram-actions-menu-BpobgzyI.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/diagram-placeholder-BmbUxxeY.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/diagram-placeholder-BmbUxxeY.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-editor-CUrbZW-u.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/excalidraw-editor-CUrbZW-u.js` | Not compressed |

…and 25 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−6% … +8%) | 11.3% |
| ✅ | long-page | Main-thread CPU | ±0% (+3 ms) (−2% … +2%) | 5.0% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−6 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | ±0% (−2 ms) (−4% … +3%) | 10.0% |
| ✅ | page-tree | TTFB | −8% (±0 ms) (−17% … −2%) | 20.8% |
| ✅ | page-tree | Main-thread CPU | ±0% (−1 ms) (−3% … +2%) | 5.0% |
| ✅ | page-tree | Requests in all | 70–146 → 70–146, varies between runs | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +2% (+12 ms) (±0% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+6 ms) (±0% … +3%) | 10.0% |
| ✅ | search | TTFB | −2% (±0 ms) (−12% … +7%) | 17.0% |
| ✅ | search | Main-thread CPU | +2% (+17 ms) (±0% … +3%) | 5.0% |
| ✅ | search | Server CPU | +1% (+1 ms) (−10% … +17%) | 29.3% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 90–94 → 90–96, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f6a145eae9e3979175aa94238e8230e83710dc92` at merge base `f6a145e`; PR: `7d6342eadad48f696c11497cb1428215c839d1e4` at `7d6342e`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 137 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 35 s · raw samples: `result.json in the pairrun-results artifact`
</details>
