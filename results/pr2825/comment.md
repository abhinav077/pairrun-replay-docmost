<!-- pairrun -->
## pairrun · ⚠️ 45 warnings · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/home-tab-atom-DgLVexqD.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/home-tab-atom-DgLVexqD.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index-DaKSQR-K.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/index-DaKSQR-K.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-archived-notice-C-oSiHNy.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-archived-notice-C-oSiHNy.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/useQuery-CP-pqlHT.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/base-view-CuMDJoQf.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/base-view-CuMDJoQf.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-skeleton-C_SNzKcP.js` | New request |

…and 59 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−3 ms) (−5% … +2%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−9% … +14%) | 20.3% |
| ✅ | long-page | Main-thread CPU | +1% (+16 ms) (±0% … +3%) | 5.0% |
| ✅ | long-page | Server CPU | −19% (−92 ms) (−26% … +1%) | 25.7% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 155–162 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +3% (+7 ms) (−1% … +6%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−15% … +13%) | 31.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +3% (+8 ms) (−1% … +7%) | 10.0% |
| ✅ | search | TTFB | −7% (±0 ms) (−32% … +13%) | 53.8% |
| ✅ | search | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 93–99 → 92–99, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/base-formula/src/index.client.ts`, `packages/base-formula/src/index.server.ts`, `packages/base-formula/src/timeline/dependency-shift.ts`, `packages/base-formula/src/timeline/index.ts`, `packages/base-formula/src/timeline/range.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `d54688c7b180fafebc384cc89b3328d66d6a6395` at merge base `d54688c`; PR: `bb5eb99d77051fb13b4be7d3151ae997c6f1dc84` at `bb5eb99`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 43 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 30 s · raw samples: `result.json in the pairrun-results artifact`
</details>
