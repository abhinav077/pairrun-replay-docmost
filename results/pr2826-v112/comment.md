<!-- pairrun -->
## pairrun · ⚠️ 1 warning · ❔ 3 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/wall-clock-CEFU_BFT.js` | New request |
| ❔ | page-tree | LCP | 546 ms | 574 ms | +3% (+14 ms) (±0% … +5%) | Inconclusive |
| ❔ | page-tree | FCP | 262 ms | 294 ms | +6% (+17 ms) (±0% … +11%) | Inconclusive |
| ❔ | page-tree | Server CPU | 135 ms | 286 ms | +43% (+58 ms) (−4% … +80%) | Inconclusive |
| ℹ️ | long-page · open long page | Requests | 93× | 92× | `GET /assets/:hash.js` | Fewer requests |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−3% … +5%) | 10.0% |
| ✅ | long-page | TTFB | +2% (±0 ms) (−13% … +17%) | 22.6% |
| ✅ | long-page | Main-thread CPU | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| 🟢 | long-page | Server CPU | −28% (−129 ms) (−38% … −20%) | 20.4% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 155–161 → 154–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | TTFB | −11% (±0 ms) (−25% … −1%) | 19.3% |
| ✅ | page-tree | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 87–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | search | TTFB | −6% (±0 ms) (−25% … +9%) | 37.2% |
| ✅ | search | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| 🟢 | search | Server CPU | −27% (−49 ms) (−41% … −4%) | 33.6% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–99 → 91–95, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/callout/utils.ts`, `packages/editor-ext/src/lib/footnotes/index.ts`, `packages/editor-ext/src/lib/footnotes/rules.ts`, `packages/editor-ext/src/lib/footnotes/yjs-footnote-layout.ts`, `packages/editor-ext/src/lib/footnotes/yjs-footnote-order.ts`, `packages/editor-ext/src/lib/status.ts`, `packages/editor-ext/src/lib/table/index.ts`, `packages/editor-ext/src/lib/table/yjs-column-order.ts`, `packages/editor-ext/src/lib/table/yjs-table-layout-read.ts`, `packages/editor-ext/src/lib/table/yjs-table-layout.ts`, and 1 more
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `765d260cdad47e7befaa992bf2fc88d80c73473f` at merge base `765d260`; PR: `beb04c09b8259e47ada31dc7c1baed4ec8117b87` at `beb04c0`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 28 s · raw samples: `result.json in the pairrun-results artifact`
</details>
