<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −3% (−10 ms) (−5% … −1%) | 10.0% |
| ✅ | long-page | TTFB | −5% (±0 ms) (−17% … +7%) | 23.6% |
| ✅ | long-page | Main-thread CPU | +1% (+8 ms) (−1% … +3%) | 5.0% |
| ✅ | long-page | Server CPU | −12% (−68 ms) (−25% … +2%) | 24.2% |
| ✅ | long-page | Requests in all | 210, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 148–158 → 149–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−8 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −2% (−9 ms) (−6% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | −7% (±0 ms) (−13% … +2%) | 20.0% |
| ✅ | page-tree | Main-thread CPU | −2% (−17 ms) (−3% … −1%) | 5.0% |
| ✅ | page-tree | Server CPU | −4% (−7 ms) (−25% … +35%) | 53.8% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 81–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−5 ms) (−3% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −2% (−6 ms) (−5% … +1%) | 10.0% |
| ✅ | search | TTFB | −13% (±0 ms) (−52% … +38%) | 106.3% |
| ✅ | search | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | search | Server CPU | −9% (−17 ms) (−23% … +1%) | 26.3% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–93 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f3e0ec10b50ab8144e0e89944990b36e69602cdf` at merge base `f3e0ec1`; PR: `43a40083c20c52dc3555940b9e82988ce79cab7e` at `43a4008`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 126 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 59 s · raw samples: `result.json in the pairrun-results artifact`
</details>
