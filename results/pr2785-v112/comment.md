<!-- pairrun -->
## pairrun · ⚠️ 2 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/page-state-pref-BaxvyUej.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/page-state-pref-BaxvyUej.js` | Not compressed |
| ❔ | page-tree | Server CPU | 173 ms | 174 ms | +7% (+12 ms) (−8% … +45%) | Inconclusive |
| ℹ️ | long-page · open long page | Requests | 95× | 94× | `GET /assets/:hash.js` | Fewer requests |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +2% (+6 ms) (−2% … +3%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−13% … +12%) | 22.4% |
| ✅ | long-page | Main-thread CPU | ±0% (−3 ms) (−2% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | +3% (+16 ms) (−11% … +22%) | 25.8% |
| ✅ | long-page | Requests in all | 211, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 148–158 → 150–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | −1% (±0 ms) (−12% … +7%) | 14.9% |
| ✅ | page-tree | Main-thread CPU | +1% (+9 ms) (±0% … +3%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+8 ms) (−1% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+4 ms) (−2% … +5%) | 10.0% |
| ✅ | search | TTFB | −6% (±0 ms) (−31% … +32%) | 60.3% |
| ✅ | search | Main-thread CPU | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | search | Server CPU | +5% (+9 ms) (−12% … +16%) | 31.5% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–91 → 87–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `19ebc02237540422e7ded4edff2e10f6749018c8` at merge base `19ebc02`; PR: `8292a45216d9feb10b3ed7162fe572dc27df53c6` at `8292a45`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 83 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 41 s · raw samples: `result.json in the pairrun-results artifact`
</details>
