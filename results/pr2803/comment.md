<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ TTFB in "long-page" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −3% (−8 ms) (−6% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −12% (±0 ms) (−19% … −5%) | 24.9% |
| ✅ | long-page | Main-thread CPU | +1% (+9 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −1% (−6 ms) (−24% … +4%) | 25.9% |
| ✅ | long-page | Requests in all | 210, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 151–158 → 150–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−3 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−6% … +4%) | 10.0% |
| ✅ | page-tree | TTFB | −3% (±0 ms) (−12% … +7%) | 15.2% |
| ✅ | page-tree | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | +1% (+2 ms) (−35% … +51%) | 60.8% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−4 ms) (−5% … +3%) | 10.0% |
| ✅ | search | TTFB | −13% (±0 ms) (−30% … −3%) | 59.6% |
| ✅ | search | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | search | Server CPU | +4% (+8 ms) (−22% … +48%) | 55.6% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–97 → 88–97, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `aa060df89a72b08e600457cf611857e9c8cf4f2f` at merge base `aa060df`; PR: `0b10a2c7f20befe8a9e11c84734c9cb42a246ca7` at `0b10a2c`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 9 s · raw samples: `result.json in the pairrun-results artifact`
</details>
