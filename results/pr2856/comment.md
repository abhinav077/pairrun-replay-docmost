<!-- pairrun -->
## pairrun · ⚠️ 32 warnings · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index-BAAmFxLB.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/index-BAAmFxLB.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-archived-notice-rOOs-quG.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-archived-notice-rOOs-quG.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-BuNVdlUU.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-BuNVdlUU.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 67× | 68× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-skeleton-Bm-MvTss.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/calendar-skeleton-Bm-MvTss.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/comment-actions-DEv_yrao.js` | New request |

…and 40 more in the raw results.

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ FCP in "long-page" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −3% (−8 ms) (−6% … ±0%) | 10.0% |
| ✅ | long-page | TTFB | −4% (±0 ms) (−12% … +2%) | 12.3% |
| ✅ | long-page | Main-thread CPU | −1% (−8 ms) (−3% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −3% (−10 ms) (−7% … +2%) | 10.0% |
| ✅ | long-page | Requests in all | 215, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 155–162 → 155–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (±0 ms) (−3% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−5% … +4%) | 10.0% |
| ✅ | page-tree | TTFB | −3% (±0 ms) (−10% … +7%) | 16.6% |
| ✅ | page-tree | Main-thread CPU | +1% (+4 ms) (−2% … +3%) | 5.0% |
| ✅ | page-tree | Server CPU | −3% (−8 ms) (−14% … ±0%) | 18.9% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +4% (+10 ms) (+1% … +7%) | 10.0% |
| ✅ | search | TTFB | +2% (±0 ms) (−7% … +11%) | 15.1% |
| ✅ | search | Main-thread CPU | +2% (+11 ms) (±0% … +3%) | 5.0% |
| ✅ | search | Server CPU | +3% (+4 ms) (−1% … +9%) | 12.4% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 89–94 → 91–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0753985c2c3a2fa966256d1b14028b9f213ce055` at merge base `0753985`; PR: `303ea054edecfa13121a946b2e6702dc19900311` at `303ea05`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 146 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 55 s · raw samples: `result.json in the pairrun-results artifact`
</details>
