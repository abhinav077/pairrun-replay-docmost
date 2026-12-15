<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ FCP in "long-page" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+4 ms) (±0% … +3%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +2% (+8 ms) (+1% … +5%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−10% … +15%) | 17.9% |
| ✅ | long-page | Main-thread CPU | ±0% (+8 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | −1% (−4 ms) (−17% … +22%) | 27.0% |
| ✅ | long-page | Requests in all | 210, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 149–158 → 150–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | ±0% (+1 ms) (−4% … +4%) | 10.0% |
| ✅ | page-tree | TTFB | −4% (±0 ms) (−16% … +8%) | 39.2% |
| ✅ | page-tree | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | +2% (+3 ms) (−6% … +24%) | 31.9% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 81–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +2% (+8 ms) (±0% … +5%) | 10.0% |
| ✅ | search | TTFB | −7% (±0 ms) (−36% … +25%) | 65.1% |
| ✅ | search | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +6% (+9 ms) (−1% … +16%) | 18.2% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–91 → 88–92, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `4007d9fead7384eea89df501b6725f978f8ef18b` at merge base `4007d9f`; PR: `74fe2c62ba2b3c814962ea3be8fe2c10d3af4219` at `74fe2c6`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 150 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 56 s · raw samples: `result.json in the pairrun-results artifact`
</details>
