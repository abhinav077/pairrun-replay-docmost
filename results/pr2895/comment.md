<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | long-page | TTFB | +3% (±0 ms) (−5% … +14%) | 26.9% |
| ✅ | long-page | Main-thread CPU | −1% (−12 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | ±0% (−1 ms) (−3% … +5%) | 10.0% |
| ✅ | long-page | Requests in all | 245, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 136–142 → 136–140, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +3% (+18 ms) (+1% … +5%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +6% (+21 ms) (+1% … +10%) | 10.0% |
| ✅ | page-tree | TTFB | +3% (±0 ms) (−8% … +11%) | 12.8% |
| ✅ | page-tree | Main-thread CPU | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | page-tree | Server CPU | ±0% (−1 ms) (−3% … +4%) | 28.2% |
| ✅ | page-tree | Requests in all | 78, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 73–77 → 73–76, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | search | TTFB | +3% (±0 ms) (−6% … +13%) | 14.7% |
| ✅ | search | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | ±0% (±0 ms) (−3% … +3%) | 14.6% |
| ✅ | search | Requests in all | 79, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 78–81 → 77–81, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `8b8af88d7950e83d33365a0e168fcb359e9e3fb9` at merge base `8b8af88`; PR: `6d17668351d2e74d616f502a59bbeac04dc6adc7` at `6d17668`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 143 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 26 s · raw samples: `result.json in the pairrun-results artifact`
</details>
