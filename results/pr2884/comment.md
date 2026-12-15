<!-- pairrun -->
## pairrun · ⚠️ 69 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 32× | 33× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconTrash-jc_etaDY.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/announcement-query-ClrsyPVV.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/announcement-query-ClrsyPVV.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index-DJ_IskxL.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/index-DJ_IskxL.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-BnPKofwx.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-BnPKofwx.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/workspace-service-DVSIEgcU.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/workspace-service-DVSIEgcU.js` | Not compressed |

…and 103 more in the raw results.

ℹ️ TTFB in "long-page" fell with run order on base only (τ −0.50), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "page-tree" fell with run order on base only (τ −0.55), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (±0% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+4 ms) (±0% … +3%) | 10.0% |
| ✅ | long-page | TTFB | +7% (±0 ms) (−5% … +16%) | 24.8% |
| ✅ | long-page | Main-thread CPU | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | +1% (+2 ms) (−3% … +3%) | 10.0% |
| ✅ | long-page | Requests in all | 228, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 157–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−5% … +3%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | Server CPU | +1% (+3 ms) (−2% … +5%) | 15.0% |
| ✅ | page-tree | Requests in all | 74, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | search | TTFB | +2% (±0 ms) (−11% … +14%) | 29.7% |
| ✅ | search | Main-thread CPU | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | search | Server CPU | +1% (+1 ms) (−2% … +5%) | 10.0% |
| ✅ | search | Requests in all | 75, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 92–94 → 92–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a32ba2eee0a11f6737f5a14541ada463918bb5a8` at merge base `a32ba2e`; PR: `0aa122cd83336c052528f476b00ff9c56d80d8dd` at `0aa122c`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 28 s · raw samples: `result.json in the pairrun-results artifact`
</details>
