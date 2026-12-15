<!-- pairrun -->
## pairrun · ⚠️ 26 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/home-tab-atom-BEGIXcDc.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/home-tab-atom-BEGIXcDc.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-CQ_Whv_K.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-CQ_Whv_K.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 76× | 80× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-frame-DOkWjgfn.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/calendar-frame-DOkWjgfn.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/diagram-actions-menu-htR-3_od.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/diagram-actions-menu-htR-3_od.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/form-status-BSiwttqA.js` | New request |

…and 35 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +2% (+4 ms) (−1% … +6%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−13% … +10%) | 16.1% |
| ✅ | long-page | Main-thread CPU | +1% (+16 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | Requests in all | 245, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 135–142 → 134–141, varies between runs | +5 queries or +20% in a step, in every run |
| 🟢 | page-tree | LCP | −5% (−29 ms) (−6% … −3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| 🟢 | page-tree | FCP | −9% (−29 ms) (−13% … −5%) | 10.0% |
| ✅ | page-tree | TTFB | −6% (±0 ms) (−13% … ±0%) | 15.3% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −35% (−104 ms) (−41% … +1%) | 36.9% |
| ✅ | page-tree | Requests in all | 78, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 72–76 → 73–76, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+4 ms) (−1% … +5%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−3% … +9%) | 12.7% |
| ✅ | search | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +3% (+4 ms) (−1% … +8%) | 19.2% |
| ✅ | search | Requests in all | 79, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 77–81 → 78–82, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `edebdf35587cc772723d72a44d3752ed25db4006` at merge base `edebdf3`; PR: `7a27808298bd250ef474d2374b0e4083f8cba08a` at `7a27808`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 25 s · raw samples: `result.json in the pairrun-results artifact`
</details>
