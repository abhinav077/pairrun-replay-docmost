<!-- pairrun -->
## pairrun · ⚠️ 21 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 30× | 32× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 67× | 73× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-skeleton-BSqmRdnq.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/calendar-skeleton-BSqmRdnq.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/diagram-placeholder-DWGMgYjS.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/diagram-placeholder-DWGMgYjS.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/form-status-oIRkkarG.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/form-status-oIRkkarG.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/mention-view-pferEBvm.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/mention-view-pferEBvm.js` | Not compressed |

…and 33 more in the raw results.

ℹ️ LCP in "long-page" fell with run order on base only (τ −0.54), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "long-page" fell with run order on base only (τ −0.58), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+4 ms) (−3% … +2%) | 10.0% |
| ✅ | long-page | TTFB | +3% (±0 ms) (−6% … +29%) | 34.8% |
| ✅ | long-page | Main-thread CPU | −1% (−15 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | Server CPU | −1% (−4 ms) (−7% … +1%) | 10.0% |
| ✅ | long-page | Requests in all | 225, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 155–162 → 158–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +1% (+4 ms) (−1% … +6%) | 10.0% |
| ✅ | page-tree | TTFB | −3% (±0 ms) (−11% … +9%) | 18.7% |
| ✅ | page-tree | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | ±0% (−1 ms) (−4% … +4%) | 23.8% |
| ✅ | page-tree | Requests in all | 74, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +3% (+8 ms) (±0% … +6%) | 10.0% |
| ✅ | search | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +2% (+2 ms) (±0% … +4%) | 15.1% |
| ✅ | search | Requests in all | 75, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–94 → 90–95, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5a0f62edf349e1b4bfeb020e316a1125c72a25c2` at merge base `5a0f62e`; PR: `9607273aa9eeaa2ff62082cdff46692813cdc3b2` at `9607273`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 33 s · raw samples: `result.json in the pairrun-results artifact`
</details>
