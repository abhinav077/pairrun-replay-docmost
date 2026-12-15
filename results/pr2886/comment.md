<!-- pairrun -->
## pairrun · ⚠️ 19 warnings · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 30× | 32× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 71× | 73× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/base-view-kdsYkmuu.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/base-view-kdsYkmuu.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-frame-CPJFOWAD.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/calendar-frame-CPJFOWAD.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/cover-credit-DDOx_Knf.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/label-option-tlJmwSAF.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/label-option-tlJmwSAF.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/property-converting-mAxNgGOF.js` | New request |

…and 26 more in the raw results.

ℹ️ TTFB in "long-page" fell with run order on base only (τ −0.56), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−10% … +12%) | 22.5% |
| ✅ | long-page | Main-thread CPU | −1% (−20 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | Server CPU | +1% (+2 ms) (−3% … +15%) | 17.9% |
| ✅ | long-page | Requests in all | 228, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 155–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | ±0% (−2 ms) (−5% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | +2% (±0 ms) (−9% … +8%) | 12.9% |
| ✅ | page-tree | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −5% (−18 ms) (−29% … ±0%) | 20.9% |
| ✅ | page-tree | Requests in all | 74, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 84–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+4 ms) (−1% … +3%) | 10.0% |
| ✅ | search | TTFB | +3% (±0 ms) (−7% … +16%) | 25.2% |
| ✅ | search | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +4% (+5 ms) (−1% … +11%) | 16.0% |
| ✅ | search | Requests in all | 75, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–94 → 91–95, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `de4a8609e67aff57bd8cceb8b44b4faff9e93d25` at merge base `de4a860`; PR: `4cee8539d47088916367f077a125619aa273f22b` at `4cee853`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 131 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 11 s · raw samples: `result.json in the pairrun-results artifact`
</details>
