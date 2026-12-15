<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | long-page | TTFB | +2% (±0 ms) (−9% … +14%) | 21.3% |
| ✅ | long-page | Main-thread CPU | +1% (+25 ms) (±0% … +3%) | 5.0% |
| ✅ | long-page | Server CPU | +4% (+19 ms) (−8% … +22%) | 24.0% |
| ✅ | long-page | Requests in all | 211, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 147–158 → 148–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +1% (+4 ms) (−3% … +6%) | 10.0% |
| ✅ | page-tree | TTFB | +4% (±0 ms) (−9% … +25%) | 31.1% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −11% (−20 ms) (−31% … +8%) | 41.4% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 81–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −2% (−7 ms) (−5% … ±0%) | 10.0% |
| ✅ | search | TTFB | −27% (−1 ms) (−50% … +14%) | 81.3% |
| ✅ | search | Main-thread CPU | +1% (+9 ms) (±0% … +2%) | 5.0% |
| 🟢 | search | Server CPU | −28% (−58 ms) (−41% … −11%) | 27.1% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–91 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `cbdeb86511c10e5440a9020d716a7338a188dc88` at merge base `cbdeb86`; PR: `92f8f82bede8498fc96d1103e865a542be158a56` at `92f8f82`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 115 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 59 s · raw samples: `result.json in the pairrun-results artifact`
</details>
