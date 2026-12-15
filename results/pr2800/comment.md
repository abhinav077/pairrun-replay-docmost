<!-- pairrun -->
## pairrun · ⚠️ 15 warnings · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 30× | 32× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 16× | 17× | `GET /assets/:hash.css` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/base-view-BS-yKtmU.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/base-view-BS-yKtmU.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/cover-credit-ZFtcNfxZ.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-menu-DPCXcaYO.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/excalidraw-menu-DPCXcaYO.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/label-option-VPYgVwiv.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/label-option-VPYgVwiv.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/mention-view-BtLbkPKF.js` | New request |

…and 18 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−2% … +2%) | 10.0% |
| ✅ | long-page | TTFB | +2% (±0 ms) (−7% … +13%) | 14.7% |
| ✅ | long-page | Main-thread CPU | −1% (−10 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | −1% (−7 ms) (−5% … +4%) | 16.5% |
| ✅ | long-page | Requests in all | 210, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 150–158 → 150–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−4 ms) (−4% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | −5% (±0 ms) (−15% … +2%) | 24.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | page-tree | Server CPU | +3% (+5 ms) (−2% … +8%) | 17.7% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 81–87 → 84–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | search | TTFB | −24% (−1 ms) (−48% … +18%) | 80.0% |
| ✅ | search | Main-thread CPU | −1% (−5 ms) (−2% … ±0%) | 5.0% |
| ✅ | search | Server CPU | +2% (+3 ms) (−5% … +7%) | 10.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–91 → 88–92, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f3e0ec10b50ab8144e0e89944990b36e69602cdf` at merge base `f3e0ec1`; PR: `43a40083c20c52dc3555940b9e82988ce79cab7e` at `43a4008`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 82 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 33 s · raw samples: `result.json in the pairrun-results artifact`
</details>
