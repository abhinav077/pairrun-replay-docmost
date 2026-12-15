<!-- pairrun -->
## pairrun · ⚠️ 31 warnings · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 30× | 31× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index-CKJLmEwf.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/index-CKJLmEwf.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-skeleton-BwOS_PYV.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/calendar-skeleton-BwOS_PYV.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/diagram-actions-menu-zRaQrudq.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/diagram-actions-menu-zRaQrudq.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/diagram-placeholder-CPIYFCQX.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/diagram-placeholder-CPIYFCQX.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/form-status-DPoXUAZs.js` | New request |

…and 38 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +2% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | long-page | TTFB | +2% (±0 ms) (−6% … +10%) | 13.3% |
| ✅ | long-page | Main-thread CPU | ±0% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | ±0% (−1 ms) (−2% … +2%) | 10.0% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 157–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+6 ms) (−1% … +3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +3% (+7 ms) (−1% … +6%) | 10.0% |
| ✅ | page-tree | TTFB | −8% (±0 ms) (−26% … +1%) | 23.8% |
| ✅ | page-tree | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | +2% (+5 ms) (−3% … +4%) | 14.9% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 84–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −2% (−4 ms) (−4% … ±0%) | 10.0% |
| ✅ | search | TTFB | −3% (±0 ms) (−11% … +6%) | 16.4% |
| ✅ | search | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +4% (+4 ms) (±0% … +6%) | 13.7% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–95 → 92–95, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f03b503aa5afc0d93cd4bf27747a9654eaf049a3` at merge base `f03b503`; PR: `919b19dfca76e6132f14e9207df7a3918f224563` at `919b19d`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 11 s · raw samples: `result.json in the pairrun-results artifact`
</details>
