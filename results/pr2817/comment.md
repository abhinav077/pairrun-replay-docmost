<!-- pairrun -->
## pairrun · ⚠️ 20 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 24× | 26× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 65× | 66× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-frame-CDcybjFS.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/calendar-frame-CDcybjFS.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/comment-actions-DOIVfTrc.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/comment-actions-DOIVfTrc.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-menu-CYKwqtIc.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/excalidraw-menu-CYKwqtIc.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/extensions-CRHGowlx.css` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/extensions-CRHGowlx.css` | Not compressed |

…and 27 more in the raw results.

ℹ️ LCP in "search" fell with run order on PR only (τ −0.50), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "search" fell with run order on PR only (τ −0.57), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −5% (±0 ms) (−10% … ±0%) | 12.2% |
| ✅ | long-page | Main-thread CPU | ±0% (+2 ms) (−2% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | +1% (+5 ms) (−10% … +18%) | 20.5% |
| ✅ | long-page | Requests in all | 216, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 149–158 → 148–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −2% (−8 ms) (−4% … +1%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−9% … +12%) | 16.8% |
| ✅ | page-tree | Main-thread CPU | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −13% (−22 ms) (−36% … −1%) | 37.3% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 82–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−4 ms) (−4% … +1%) | 10.0% |
| ✅ | search | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | −4% (−8 ms) (−25% … +7%) | 25.8% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–91 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `929a30ecafaef6489ac1ee9b6fe4ad466cd49645` at merge base `929a30e`; PR: `8eafd2355d1b751e649864a6d9abd971a40f8694` at `8eafd23`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 129 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 57 s · raw samples: `result.json in the pairrun-results artifact`
</details>
