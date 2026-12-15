<!-- pairrun -->
## pairrun · ⚠️ 1 warning · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 95× | 96× | `GET /assets/:hash.js` | More requests |
| ℹ️ | long-page · open long page | Requests | 1× | 0× | `GET /assets/page-list-time-Bxwacjgd.js` | Removed request |

ℹ️ LCP in "long-page" fell with run order on PR only (τ −0.61), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "long-page" fell with run order on PR only (τ −0.62), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "long-page" fell with run order on PR only (τ −0.59), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "search" fell with run order on base only (τ −0.52), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "search" fell with run order on base only (τ −0.51), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −2% (±0 ms) (−12% … +7%) | 17.3% |
| ✅ | long-page | Main-thread CPU | −1% (−10 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | −1% (−4 ms) (−4% … +1%) | 10.0% |
| ✅ | long-page | Requests in all | 225, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–161 → 157–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−4 ms) (−5% … +4%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−9% … +9%) | 15.2% |
| ✅ | page-tree | Main-thread CPU | +1% (+4 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | ±0% (−1 ms) (−3% … +2%) | 13.9% |
| ✅ | page-tree | Requests in all | 74, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−8% … +12%) | 17.7% |
| ✅ | search | Main-thread CPU | +1% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | search | Server CPU | ±0% (±0 ms) (−2% … +2%) | 20.0% |
| ✅ | search | Requests in all | 75, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 92–95 → 92–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `9aa53f90518dd7afec4a297f6d2538141b63a623` at merge base `9aa53f9`; PR: `4eb94762a63c2f91a0e552bf1ebd4a3c73d882f4` at `4eb9476`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 29 s · raw samples: `result.json in the pairrun-results artifact`
</details>
