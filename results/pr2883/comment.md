<!-- pairrun -->
## pairrun · ⚠️ 22 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 31× | 34× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-archived-notice-DbyeQEIg.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-archived-notice-DbyeQEIg.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 66× | 73× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/comment-actions-CjWxp-Mf.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/comment-actions-CjWxp-Mf.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/cover-credit-CISdZrJJ.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-editor-VjmtzhLf.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/excalidraw-editor-VjmtzhLf.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/microsoft-fullscreen-modal-BheQhWU-.js` | New request |

…and 39 more in the raw results.

ℹ️ TTFB in "page-tree" fell with run order on PR only (τ −0.50), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−3 ms) (−4% … +2%) | 10.0% |
| ✅ | long-page | TTFB | −6% (±0 ms) (−14% … +6%) | 15.6% |
| ✅ | long-page | Main-thread CPU | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | +2% (+5 ms) (−1% … +5%) | 10.0% |
| ✅ | long-page | Requests in all | 228, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 134–139 → 132–139, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +2% (+12 ms) (−1% … +5%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +3% (+8 ms) (−2% … +9%) | 10.0% |
| ✅ | page-tree | TTFB | −10% (±0 ms) (−18% … +2%) | 17.4% |
| ✅ | page-tree | Main-thread CPU | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | Requests in all | 74, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 74–76 → 73–76, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−4% … +5%) | 10.0% |
| ✅ | search | TTFB | −4% (±0 ms) (−12% … +6%) | 15.8% |
| ✅ | search | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | −1% (−1 ms) (−18% … +4%) | 32.9% |
| ✅ | search | Requests in all | 75, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 78–81 → 77–81, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `27604fe791cdd974ac70dc6ee34618aed454c66c` at merge base `27604fe`; PR: `2951c4b4c1f24ec067e733cd7e9b0df47bbbe479` at `2951c4b`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 9 s · raw samples: `result.json in the pairrun-results artifact`
</details>
