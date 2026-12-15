<!-- pairrun -->
## pairrun · ⚠️ 2 warnings · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/diagram-actions-menu-BWC_IHZX.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/diagram-actions-menu-BWC_IHZX.js` | Not compressed |
| ❔ | page-tree | TTFB | 2 ms | 2 ms | +5% (±0 ms) (−4% … +20%) | Inconclusive |
| ❔ | page-tree | Server CPU | 201 ms | 360 ms | +4% (+8 ms) (−9% … +77%) | Inconclusive |
| ℹ️ | long-page · open long page | Requests | 1× | 0× | `GET /assets/property-converting-BCAZRUE-.js` | Removed request |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−1% … +4%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−10% … +7%) | 15.4% |
| ✅ | long-page | Main-thread CPU | −1% (−12 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | Server CPU | ±0% (−2 ms) (−16% … +15%) | 23.0% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 155–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+8 ms) (−1% … +5%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +2% (+7 ms) (−3% … +8%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | +1% (+5 ms) (±0% … +2%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 87–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−2% … +2%) | 10.0% |
| ✅ | search | TTFB | −4% (±0 ms) (−28% … +5%) | 25.1% |
| ✅ | search | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Server CPU | +1% (+2 ms) (−22% … +8%) | 20.7% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–94 → 91–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `12ad38e9d458492d806aca83681e637ed061a12b` at merge base `12ad38e`; PR: `d58fb30b6b90152b8c24970a3eb9c80ad71a719f` at `d58fb30`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 154 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 5 s · raw samples: `result.json in the pairrun-results artifact`
</details>
