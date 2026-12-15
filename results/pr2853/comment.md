<!-- pairrun -->
## pairrun · ⚠️ 18 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 31× | 32× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 65× | 70× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/diagram-actions-menu-BGuIirmT.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/diagram-actions-menu-BGuIirmT.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/kanban-card-properties-GyoAq_Be.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/kanban-card-properties-GyoAq_Be.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/page-DaMzlTIA.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/page-DaMzlTIA.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/page-state-pref-CsZ_XZ_8.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/page-state-pref-CsZ_XZ_8.js` | Not compressed |

…and 24 more in the raw results.

ℹ️ TTFB in "page-tree" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | long-page | TTFB | +1% (±0 ms) (−6% … +9%) | 12.0% |
| ✅ | long-page | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | +1% (+2 ms) (−5% … +6%) | 17.8% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 153–162 → 156–161, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +2% (+12 ms) (±0% … +4%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +4% (+12 ms) (±0% … +8%) | 10.0% |
| ✅ | page-tree | TTFB | −3% (±0 ms) (−7% … +2%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | +2% (+11 ms) (±0% … +3%) | 5.0% |
| ✅ | page-tree | Server CPU | ±0% (+1 ms) (−4% … +11%) | 24.7% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+4 ms) (±0% … +3%) | 10.0% |
| ✅ | search | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +2% (+3 ms) (−5% … +7%) | 18.4% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 90–94 → 91–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1c8b2735e11404d1e03d857ec25f5f10ab232a71` at merge base `1c8b273`; PR: `96b44508f985862ca0e5dd99f140018843e5f3ff` at `96b4450`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 140 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 32 s · raw samples: `result.json in the pairrun-results artifact`
</details>
