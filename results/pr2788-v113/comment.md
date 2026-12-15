<!-- pairrun -->
## pairrun · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ℹ️ | long-page · open long page | Requests | 95× | 94× | `GET /assets/:hash.js` | Fewer requests |

ℹ️ TTFB in "long-page" fell with run order on base only (τ −0.50), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | long-page | TTFB | −9% (±0 ms) (−19% … −1%) | 20.8% |
| ✅ | long-page | Main-thread CPU | ±0% (+5 ms) (−2% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −14% (−76 ms) (−23% … +5%) | 24.6% |
| ✅ | long-page | Requests in all | 211 → 210 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 149–158 → 148–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+4 ms) (−2% … +3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +1% (+4 ms) (−3% … +6%) | 10.0% |
| ✅ | page-tree | TTFB | −8% (±0 ms) (−20% … +3%) | 24.9% |
| ✅ | page-tree | Main-thread CPU | +1% (+9 ms) (±0% … +3%) | 5.0% |
| ✅ | page-tree | Server CPU | −8% (−17 ms) (−29% … +23%) | 41.5% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 81–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | search | TTFB | −17% (−1 ms) (−54% … +54%) | 110.1% |
| ✅ | search | Main-thread CPU | +1% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Server CPU | −10% (−19 ms) (−29% … ±0%) | 23.2% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–91 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5ed8425e273c111c4bf289ed6e9cd1ede2d9ce06` at merge base `5ed8425`; PR: `7b71a3ce19c5443a97807ff70c0f89eb3c50edae` at `7b71a3c`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 129 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 8 s · raw samples: `result.json in the pairrun-results artifact`
</details>
