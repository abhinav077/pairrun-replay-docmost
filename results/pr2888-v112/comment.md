<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ LCP in "search" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "search" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−6% … +16%) | 24.0% |
| ✅ | long-page | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | Server CPU | −1% (−2 ms) (−5% … +12%) | 16.0% |
| ✅ | long-page | Requests in all | 228, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 133–139, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−4 ms) (−3% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −3% (−8 ms) (−8% … +3%) | 10.0% |
| ✅ | page-tree | TTFB | −5% (±0 ms) (−15% … +3%) | 22.5% |
| ✅ | page-tree | Main-thread CPU | −1% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | page-tree | Server CPU | −4% (−11 ms) (−34% … +1%) | 33.7% |
| ✅ | page-tree | Requests in all | 74, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 87–89 → 73–76, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−4 ms) (−4% … +1%) | 10.0% |
| ✅ | search | TTFB | −6% (±0 ms) (−14% … ±0%) | 10.9% |
| ✅ | search | Main-thread CPU | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | search | Server CPU | ±0% (±0 ms) (−9% … +8%) | 24.7% |
| ✅ | search | Requests in all | 75, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 92–94 → 76–81, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `cb64c04bb58f662b0df38d2f8145ff5d9746c9ed` at merge base `cb64c04`; PR: `962e421e96d6f7aa9a58b9b58ba5849c28ee3e0b` at `962e421`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 27 s · raw samples: `result.json in the pairrun-results artifact`
</details>
