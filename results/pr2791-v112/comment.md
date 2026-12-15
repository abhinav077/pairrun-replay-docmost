<!-- pairrun -->
## pairrun · ⚠️ 1 warning · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 94× | 95× | `GET /assets/:hash.js` | More requests |
| ❔ | search | Server CPU | 177 ms | 194 ms | +8% (+14 ms) (−14% … +68%) | Inconclusive |
| ℹ️ | long-page · open long page | Requests | 1× | 0× | `GET /assets/page-state-pref-BaxvyUej.js` | Removed request |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +5%) | 10.0% |
| ✅ | long-page | TTFB | −8% (±0 ms) (−26% … +2%) | 36.9% |
| ✅ | long-page | Main-thread CPU | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | ±0% (±0 ms) (−14% … +20%) | 22.0% |
| ✅ | long-page | Requests in all | 211, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 150–158 → 152–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−8 ms) (−4% … ±0%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −3% (−7 ms) (−8% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | −12% (±0 ms) (−22% … ±0%) | 23.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −4% (−4 ms) (−15% … +6%) | 43.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 81–87 → 82–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (−1 ms) (−4% … +5%) | 10.0% |
| ✅ | search | TTFB | −3% (±0 ms) (−15% … +17%) | 42.5% |
| ✅ | search | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–97 → 88–98, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `080b924367bec99de924eda2d80cd76c213f2a19` at merge base `080b924`; PR: `e10cefbba519ce17e6ae9212944cf5b8a05d9891` at `e10cefb`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 40 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 7 s · raw samples: `result.json in the pairrun-results artifact`
</details>
