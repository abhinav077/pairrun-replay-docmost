<!-- pairrun -->
## pairrun · ⚠️ 36 warnings · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/home-tab-atom-BC_vgrSR.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/home-tab-atom-BC_vgrSR.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index-DvTpimse.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/index-DvTpimse.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-archived-notice-DQnEZLPl.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-archived-notice-DQnEZLPl.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/base-view-BtVbuWYZ.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/base-view-BtVbuWYZ.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-skeleton-YGNDJARy.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/calendar-skeleton-YGNDJARy.js` | Not compressed |

…and 42 more in the raw results.

ℹ️ LCP in "long-page" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "long-page" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "page-tree" fell with run order on PR only (τ −0.49), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "page-tree" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "page-tree" fell with run order on PR only (τ −0.57), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "search" fell with run order on PR only (τ −0.49), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−8 ms) (−4% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −3% (−9 ms) (−7% … ±0%) | 10.0% |
| ✅ | long-page | TTFB | −4% (±0 ms) (−20% … +14%) | 38.6% |
| ✅ | long-page | Main-thread CPU | −2% (−20 ms) (−3% … ±0%) | 5.0% |
| ✅ | long-page | Server CPU | ±0% (−1 ms) (−19% … +14%) | 33.5% |
| ✅ | long-page | Requests in all | 211 → 210 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 152–158 → 150–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−5% … +3%) | 10.0% |
| ✅ | page-tree | TTFB | +3% (±0 ms) (−6% … +14%) | 20.8% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −5% (−7 ms) (−21% … +2%) | 39.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−4% … +3%) | 10.0% |
| ✅ | search | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–97 → 86–98, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5ed8425e273c111c4bf289ed6e9cd1ede2d9ce06` at merge base `5ed8425`; PR: `7b71a3ce19c5443a97807ff70c0f89eb3c50edae` at `7b71a3c`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 14 s · raw samples: `result.json in the pairrun-results artifact`
</details>
