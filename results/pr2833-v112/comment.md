<!-- pairrun -->
## pairrun · ⚠️ 1 warning · ❔ 3 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 92× | 93× | `GET /assets/:hash.js` | More requests |
| ❔ | page-tree | LCP | 556 ms | 590 ms | +5% (+26 ms) (+3% … +6%) | Inconclusive |
| ❔ | page-tree | FCP | 278 ms | 306 ms | +9% (+24 ms) (+5% … +13%) | Inconclusive |
| ❔ | page-tree | Server CPU | 293 ms | 303 ms | +47% (+139 ms) (±0% … +63%) | Inconclusive |
| ℹ️ | long-page · open long page | Requests | 1× | 0× | `GET /assets/excalidraw-menu-D_QTQKKA.js` | Removed request |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | long-page | TTFB | −9% (±0 ms) (−17% … +3%) | 15.2% |
| ✅ | long-page | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | −1% (−3 ms) (−13% … +3%) | 14.5% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 157–161 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | TTFB | +1% (±0 ms) (−8% … +13%) | 24.5% |
| ✅ | page-tree | Main-thread CPU | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−2% … +2%) | 10.0% |
| ✅ | search | TTFB | +6% (±0 ms) (−5% … +18%) | 21.3% |
| ✅ | search | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | ±0% (±0 ms) (−4% … +5%) | 13.8% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 90–95 → 91–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `61e41265d22d8f700dc58cac7f6eafb4d7c45893` at merge base `61e4126`; PR: `c54a20eecfcfcad8dea19114b3d23ee25a7e6065` at `c54a20e`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 19 s · raw samples: `result.json in the pairrun-results artifact`
</details>
