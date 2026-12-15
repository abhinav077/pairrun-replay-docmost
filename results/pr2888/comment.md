<!-- pairrun -->
## pairrun · ⚠️ 22 warnings · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 33× | 34× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-page-skeleton--rloMUis.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-page-skeleton--rloMUis.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 68× | 73× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/base-view-DMPdCQst.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/base-view-DMPdCQst.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/diagram-actions-menu-CdXcmCps.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/diagram-actions-menu-CdXcmCps.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/form-status-BZTDaNTk.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/form-status-BZTDaNTk.js` | Not compressed |

…and 30 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −2% (−8 ms) (−4% … −1%) | 10.0% |
| ✅ | long-page | TTFB | −3% (±0 ms) (−10% … +5%) | 12.8% |
| ✅ | long-page | Main-thread CPU | +1% (+8 ms) (−2% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −5% (−20 ms) (−10% … −1%) | 10.0% |
| ✅ | long-page | Requests in all | 228, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 157–162 → 132–139, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−8 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−4 ms) (−5% … +4%) | 10.0% |
| ✅ | page-tree | TTFB | −1% (±0 ms) (−8% … +6%) | 11.7% |
| ✅ | page-tree | Main-thread CPU | −2% (−14 ms) (−2% … −1%) | 5.0% |
| ✅ | page-tree | Server CPU | −2% (−6 ms) (−10% … +5%) | 31.4% |
| ✅ | page-tree | Requests in all | 74, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 73–76, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−10 ms) (−3% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −2% (−6 ms) (−4% … +1%) | 10.0% |
| ✅ | search | TTFB | −1% (±0 ms) (−11% … +8%) | 17.1% |
| ✅ | search | Main-thread CPU | −2% (−15 ms) (−3% … −1%) | 5.0% |
| ✅ | search | Server CPU | −6% (−10 ms) (−18% … −2%) | 22.2% |
| ✅ | search | Requests in all | 75, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–94 → 77–81, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `cb64c04bb58f662b0df38d2f8145ff5d9746c9ed` at merge base `cb64c04`; PR: `962e421e96d6f7aa9a58b9b58ba5849c28ee3e0b` at `962e421`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 150 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 15 s · raw samples: `result.json in the pairrun-results artifact`
</details>
