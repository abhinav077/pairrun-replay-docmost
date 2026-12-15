<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | long-page | TTFB | 2 ms | 2 ms | +17% (±0 ms) (+5% … +29%) | Inconclusive |
| ❔ | long-page | Server CPU | 294 ms | 308 ms | +6% (+19 ms) (+1% … +23%) | Inconclusive |

ℹ️ LCP in "page-tree" rose with run order on PR only (τ +0.66), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "page-tree" rose with run order on PR only (τ +0.66), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +3% (+8 ms) (+1% … +5%) | 10.0% |
| ✅ | long-page | Main-thread CPU | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–161 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (+2 ms) (−2% … +4%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | ±0% (±0 ms) (−5% … +7%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−12% … +12%) | 34.2% |
| ✅ | page-tree | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | page-tree | Server CPU | −19% (−60 ms) (−36% … −1%) | 45.8% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−2 ms) (−5% … +1%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−8% … +9%) | 12.2% |
| ✅ | search | Main-thread CPU | ±0% (+1 ms) (±0% … +1%) | 5.0% |
| ✅ | search | Server CPU | −3% (−3 ms) (−6% … +1%) | 22.8% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 90–94 → 89–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `43883076ac363d9c52ff4aec4377d2129feb47d7` at merge base `4388307`; PR: `07cfb401040aa8af74d95e7f57aa42b0a59d3130` at `07cfb40`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 43 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 33 s · raw samples: `result.json in the pairrun-results artifact`
</details>
