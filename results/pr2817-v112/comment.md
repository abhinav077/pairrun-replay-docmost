<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | page-tree | Main-thread CPU | 644 ms | 657 ms | +2% (+15 ms) (−1% … +6%) | Inconclusive |

ℹ️ 2 pairs left out: the CPU speed check just before them was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−8 ms) (−3% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −2% (−6 ms) (−8% … +2%) | 10.0% |
| ✅ | long-page | TTFB | −8% (±0 ms) (−17% … ±0%) | 16.8% |
| ✅ | long-page | Main-thread CPU | −1% (−12 ms) (−3% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | +3% (+14 ms) (−10% … +26%) | 28.7% |
| ✅ | long-page | Requests in all | 216, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 148–158 → 149–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−3% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | ±0% (−1 ms) (−6% … +5%) | 10.0% |
| ✅ | page-tree | TTFB | +2% (±0 ms) (−9% … +13%) | 15.0% |
| ✅ | page-tree | Server CPU | +3% (+4 ms) (−28% … +34%) | 45.9% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−6 ms) (−3% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −2% (−5 ms) (−6% … +1%) | 10.0% |
| ✅ | search | TTFB | −4% (±0 ms) (−18% … +13%) | 36.8% |
| ✅ | search | Main-thread CPU | −2% (−13 ms) (−4% … ±0%) | 5.0% |
| ✅ | search | Server CPU | −2% (−3 ms) (−7% … +3%) | 18.9% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–91 → 87–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `929a30ecafaef6489ac1ee9b6fe4ad466cd49645` at merge base `929a30e`; PR: `8eafd2355d1b751e649864a6d9abd971a40f8694` at `8eafd23`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 143 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 50 s · raw samples: `result.json in the pairrun-results artifact`
</details>
