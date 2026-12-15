<!-- pairrun -->
## pairrun · ⚠️ 37 warnings · ❔ 1 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | page-tree | FCP | 260 ms | 300 ms | +14% (+38 ms) (+8% … +16%) | Slower |
| ⚠️ | page-tree | Server CPU | 133 ms | 284 ms | +114% (+151 ms) (+52% … +138%) | Slower |
| ⚠️ | long-page · open space | Requests | 26× | 28× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-BEhCXNMU.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-BEhCXNMU.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/comment-actions-BqRxUHxM.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/comment-actions-BqRxUHxM.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/diagram-placeholder-CCEfWaou.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/diagram-placeholder-CCEfWaou.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/dist-CGtDJnsS.js` | New request |

…and 52 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | long-page | TTFB | −13% (±0 ms) (−25% … +5%) | 46.1% |
| ✅ | long-page | Main-thread CPU | ±0% (+6 ms) (−1% … +2%) | 5.0% |
| 🟢 | long-page | Server CPU | −24% (−103 ms) (−38% … −17%) | 21.2% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–161 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | TTFB | −6% (±0 ms) (−15% … +6%) | 16.9% |
| ✅ | page-tree | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −2% (−10 ms) (−3% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −4% (−10 ms) (−6% … −1%) | 10.0% |
| ✅ | search | TTFB | −12% (±0 ms) (−28% … −2%) | 24.7% |
| ✅ | search | Main-thread CPU | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| 🟢 | search | Server CPU | −35% (−69 ms) (−47% … −23%) | 34.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 92–100 → 91–94, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/callout/utils.ts`, `packages/editor-ext/src/lib/footnotes/index.ts`, `packages/editor-ext/src/lib/footnotes/rules.ts`, `packages/editor-ext/src/lib/footnotes/yjs-footnote-layout.ts`, `packages/editor-ext/src/lib/footnotes/yjs-footnote-order.ts`, `packages/editor-ext/src/lib/status.ts`, `packages/editor-ext/src/lib/table/index.ts`, `packages/editor-ext/src/lib/table/yjs-column-order.ts`, `packages/editor-ext/src/lib/table/yjs-table-layout-read.ts`, `packages/editor-ext/src/lib/table/yjs-table-layout.ts`, and 1 more
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- page-tree · open space: base `diagnostics/page-tree-base-130.step-1.png`, PR `diagnostics/page-tree-pr-131.step-1.png`
- page-tree · expand Guides: base `diagnostics/page-tree-base-130.step-2.png`, PR `diagnostics/page-tree-pr-131.step-2.png`
- page-tree · expand Guide 1: base `diagnostics/page-tree-base-130.step-3.png`, PR `diagnostics/page-tree-pr-131.step-3.png`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `765d260cdad47e7befaa992bf2fc88d80c73473f` at merge base `765d260`; PR: `beb04c09b8259e47ada31dc7c1baed4ec8117b87` at `beb04c0`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 24 s · raw samples: `result.json in the pairrun-results artifact`
</details>
