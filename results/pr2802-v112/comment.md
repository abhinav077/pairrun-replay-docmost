<!-- pairrun -->
## pairrun · ⚠️ 2 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/mention-view-BRG_Y-83.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/mention-view-BRG_Y-83.js` | Not compressed |
| ❔ | page-tree | Server CPU | 169 ms | 213 ms | +8% (+13 ms) (−6% … +32%) | Inconclusive |
| ℹ️ | long-page · open long page | Requests | 94× | 93× | `GET /assets/:hash.js` | Fewer requests |

ℹ️ LCP in "long-page" fell with run order on base only (τ −0.51), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "long-page" fell with run order on base only (τ −0.49), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "page-tree" fell with run order on base only (τ −0.59), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "page-tree" fell with run order on base only (τ −0.52), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "search" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "search" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | long-page | TTFB | +6% (±0 ms) (−4% … +21%) | 32.5% |
| ✅ | long-page | Main-thread CPU | +1% (+18 ms) (−1% … +3%) | 5.0% |
| ✅ | long-page | Server CPU | −3% (−17 ms) (−20% … +7%) | 21.7% |
| ✅ | long-page | Requests in all | 210, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 147–156 → 149–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +2% (+6 ms) (−1% … +4%) | 10.0% |
| ✅ | page-tree | TTFB | −1% (±0 ms) (−8% … +9%) | 11.9% |
| ✅ | page-tree | Main-thread CPU | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 84–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−6 ms) (−3% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−3% … +1%) | 10.0% |
| ✅ | search | TTFB | −22% (−1 ms) (−48% … +6%) | 64.0% |
| ✅ | search | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Server CPU | +1% (+2 ms) (−10% … +13%) | 34.3% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–91 → 87–92, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `4007d9fead7384eea89df501b6725f978f8ef18b` at merge base `4007d9f`; PR: `74fe2c62ba2b3c814962ea3be8fe2c10d3af4219` at `74fe2c6`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 132 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 21 s · raw samples: `result.json in the pairrun-results artifact`
</details>
