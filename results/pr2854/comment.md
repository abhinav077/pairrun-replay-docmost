<!-- pairrun -->
## pairrun · ⚠️ 25 warnings · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-DZbcWw-7.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-DZbcWw-7.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/comment-actions-SCh_WE-M.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/comment-actions-SCh_WE-M.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/cover-credit-BvOqGGOH.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/diagram-actions-menu-CXkZrMVX.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/diagram-actions-menu-CXkZrMVX.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/diagram-placeholder-BZAKWHOh.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/diagram-placeholder-BZAKWHOh.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-editor-mZCqjpn-.js` | New request |

…and 26 more in the raw results.

ℹ️ TTFB in "search" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−4 ms) (−2% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −5% (±0 ms) (−15% … +3%) | 31.1% |
| ✅ | long-page | Main-thread CPU | −1% (−22 ms) (−3% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | ±0% (±0 ms) (−3% … +4%) | 13.4% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 157–162 → 154–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−3 ms) (−4% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−5% … +9%) | 22.6% |
| ✅ | page-tree | Main-thread CPU | +1% (+9 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | Server CPU | +2% (+8 ms) (−1% … +6%) | 18.8% |
| ✅ | page-tree | Requests in all | 70 → 70–146, varies between runs | any change in every run |
| ✅ | page-tree | Queries in all | 84–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+4 ms) (−1% … +3%) | 10.0% |
| ✅ | search | TTFB | −7% (±0 ms) (−14% … ±0%) | 14.2% |
| ✅ | search | Main-thread CPU | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | search | Server CPU | +3% (+5 ms) (±0% … +7%) | 10.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 89–96 → 91–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a7bc9d9dae13c8ad3d7522fe50c9a6eacc1f9e92` at merge base `a7bc9d9`; PR: `9cb3c21db9c31ed2b6829018a8837a1e95a5964f` at `9cb3c21`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 136 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 12 s · raw samples: `result.json in the pairrun-results artifact`
</details>
