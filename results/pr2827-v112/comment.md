<!-- pairrun -->
## pairrun · ⚠️ 1 warning · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 95× | 96× | `GET /assets/:hash.js` | More requests |
| ℹ️ | long-page · open long page | Requests | 1× | 0× | `GET /assets/property-converting-Cdgawtpy.js` | Removed request |

ℹ️ LCP in "page-tree" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "page-tree" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | long-page | TTFB | +2% (±0 ms) (−5% … +12%) | 14.1% |
| ✅ | long-page | Main-thread CPU | ±0% (+5 ms) (±0% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | +1% (+5 ms) (−5% … +23%) | 24.1% |
| ✅ | long-page | Requests in all | 216, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 157–161, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −2% (−12 ms) (−4% … ±0%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −4% (−13 ms) (−7% … −1%) | 10.0% |
| ✅ | page-tree | TTFB | +4% (±0 ms) (−9% … +17%) | 19.3% |
| ✅ | page-tree | Main-thread CPU | −1% (−4 ms) (−2% … ±0%) | 5.0% |
| ✅ | page-tree | Server CPU | −2% (−4 ms) (−32% … +5%) | 30.7% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+6 ms) (−1% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +2% (+5 ms) (−2% … +6%) | 10.0% |
| ✅ | search | TTFB | −15% (±0 ms) (−49% … +37%) | 96.1% |
| ✅ | search | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Server CPU | +1% (+2 ms) (−8% … +15%) | 26.2% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–93 → 92–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `fed37313c26269c8acb03600d55ba729dc07bfce` at merge base `fed3731`; PR: `137f2e8c8f5d9664e613adaf7a366cc523ca3757` at `137f2e8`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 145 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 43 s · raw samples: `result.json in the pairrun-results artifact`
</details>
