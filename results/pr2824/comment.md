<!-- pairrun -->
## pairrun · ⚠️ 25 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 27× | 28× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-skeleton-eiQunINc.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/calendar-skeleton-eiQunINc.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/comment-actions-BCpNbnTT.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/comment-actions-BCpNbnTT.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/cover-credit-CkXEqtKK.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-menu-oOMJTArs.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/excalidraw-menu-oOMJTArs.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/extensions-DCTbKZCL.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/extensions-DCTbKZCL.js` | Not compressed |

…and 30 more in the raw results.

ℹ️ 2 pairs left out: the CPU speed check just before them was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−4% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −5% (±0 ms) (−10% … +2%) | 10.0% |
| ✅ | long-page | Main-thread CPU | −2% (−26 ms) (−4% … ±0%) | 5.0% |
| ✅ | long-page | Server CPU | −4% (−21 ms) (−21% … +8%) | 30.6% |
| ✅ | long-page | Requests in all | 216, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 157–162 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−6 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −3% (−8 ms) (−6% … +1%) | 10.0% |
| ✅ | page-tree | TTFB | −10% (±0 ms) (−18% … +1%) | 17.9% |
| ✅ | page-tree | Main-thread CPU | −2% (−16 ms) (−5% … −1%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −2% (−6 ms) (−5% … +2%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−11% … +10%) | 28.0% |
| ✅ | search | Main-thread CPU | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Server CPU | −6% (−9 ms) (−16% … +7%) | 28.1% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–93 → 91–93, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6973P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f5dc1cb993fa01d865532db0e285c4822f25a355` at merge base `f5dc1cb`; PR: `db6ec49dababff232ab746ad52551bcf3b23737d` at `db6ec49`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 199 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 28 s · raw samples: `result.json in the pairrun-results artifact`
</details>
