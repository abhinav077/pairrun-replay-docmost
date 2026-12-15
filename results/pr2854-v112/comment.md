<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −2% (−4 ms) (−4% … ±0%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−9% … +10%) | 15.3% |
| ✅ | long-page | Main-thread CPU | +1% (+16 ms) (±0% … +3%) | 5.0% |
| ✅ | long-page | Server CPU | −4% (−10 ms) (−8% … ±0%) | 14.9% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−5% … +3%) | 10.0% |
| ✅ | page-tree | TTFB | −3% (±0 ms) (−12% … +7%) | 16.7% |
| ✅ | page-tree | Main-thread CPU | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | ±0% (+1 ms) (−3% … +5%) | 19.2% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 87–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−2% … +4%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−6% … +6%) | 25.5% |
| ✅ | search | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | search | Server CPU | +2% (+2 ms) (−2% … +8%) | 13.1% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 92–95 → 91–96, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a7bc9d9dae13c8ad3d7522fe50c9a6eacc1f9e92` at merge base `a7bc9d9`; PR: `9cb3c21db9c31ed2b6829018a8837a1e95a5964f` at `9cb3c21`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 12 s · raw samples: `result.json in the pairrun-results artifact`
</details>
