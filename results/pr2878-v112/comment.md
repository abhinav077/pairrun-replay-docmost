<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | long-page | Server CPU | 309 ms | 341 ms | ±0% (+1 ms) (−3% … +20%) | Inconclusive |
| ❔ | search | Server CPU | 114 ms | 136 ms | +10% (+12 ms) (+4% … +56%) | Inconclusive |

ℹ️ LCP in "long-page" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | long-page | TTFB | +2% (±0 ms) (−6% … +10%) | 12.2% |
| ✅ | long-page | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | Requests in all | 225, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 155–162 → 156–161, varies between runs | +5 queries or +20% in a step, in every run |
| 🟢 | page-tree | LCP | −6% (−36 ms) (−7% … −4%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| 🟢 | page-tree | FCP | −10% (−35 ms) (−12% … −6%) | 10.0% |
| ✅ | page-tree | TTFB | +3% (±0 ms) (−4% … +10%) | 17.2% |
| ✅ | page-tree | Main-thread CPU | −1% (−5 ms) (−2% … +1%) | 5.0% |
| 🟢 | page-tree | Server CPU | −35% (−102 ms) (−55% … −21%) | 35.3% |
| ✅ | page-tree | Requests in all | 74, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+7 ms) (±0% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | search | TTFB | −2% (±0 ms) (−9% … +6%) | 14.1% |
| ✅ | search | Main-thread CPU | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | search | Requests in all | 75, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–94 → 91–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `697e5ed14b416b964bc19a68219f51f4f64bf41d` at merge base `697e5ed`; PR: `01c117931dccaae638f577f7a65ac7db26063bb5` at `01c1179`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 172 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 49 s · raw samples: `result.json in the pairrun-results artifact`
</details>
