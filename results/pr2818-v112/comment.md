<!-- pairrun -->
## pairrun · ⚠️ 2 warnings · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/property-converting-Cdgawtpy.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/property-converting-Cdgawtpy.js` | Not compressed |
| ℹ️ | long-page · open long page | Requests | 96× | 95× | `GET /assets/:hash.js` | Fewer requests |

ℹ️ TTFB in "long-page" fell with run order on PR only (τ −0.58), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | long-page | TTFB | +2% (±0 ms) (−6% … +10%) | 13.1% |
| ✅ | long-page | Main-thread CPU | ±0% (+7 ms) (−2% … +3%) | 5.0% |
| ✅ | long-page | Server CPU | −4% (−25 ms) (−18% … +9%) | 26.2% |
| ✅ | long-page | Requests in all | 216, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 155–162 → 157–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−3 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−5 ms) (−5% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | −4% (±0 ms) (−12% … +5%) | 14.4% |
| ✅ | page-tree | Main-thread CPU | −1% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | page-tree | Server CPU | −17% (−36 ms) (−31% … −5%) | 26.6% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −2% (−6 ms) (−4% … +1%) | 10.0% |
| ✅ | search | TTFB | −26% (−2 ms) (−55% … +25%) | 95.9% |
| ✅ | search | Main-thread CPU | −1% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | search | Server CPU | −13% (−31 ms) (−32% … +14%) | 42.1% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 92–95 → 91–95, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `053e6df1abf11acc422a3d83489ddab687534cd8` at merge base `053e6df`; PR: `9f8aee59f4fa07b3f5dcf74d9c5e7d338243e1be` at `9f8aee5`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 134 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 30 s · raw samples: `result.json in the pairrun-results artifact`
</details>
