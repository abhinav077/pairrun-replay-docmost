<!-- pairrun -->
## pairrun · ⚠️ 21 warnings · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 30× | 32× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/base-view-DcqMX-Bl.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/base-view-DcqMX-Bl.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/comment-actions-ArG_Cnkl.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/comment-actions-ArG_Cnkl.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/cover-credit-CaNUYNwr.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/extensions-BCogDJIF.css` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/extensions-BCogDJIF.css` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/extensions-buGfQKYO.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/extensions-buGfQKYO.js` | Not compressed |

…and 26 more in the raw results.

ℹ️ LCP in "search" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "search" fell with run order on PR only (τ −0.53), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−2% … +5%) | 10.0% |
| ✅ | long-page | TTFB | +1% (±0 ms) (−7% … +9%) | 11.4% |
| ✅ | long-page | Main-thread CPU | +2% (+19 ms) (±0% … +4%) | 5.0% |
| ✅ | long-page | Server CPU | +4% (+16 ms) (−10% … +16%) | 25.0% |
| ✅ | long-page | Requests in all | 211, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 148–156 → 147–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | page-tree | TTFB | +1% (±0 ms) (−7% … +10%) | 12.9% |
| ✅ | page-tree | Main-thread CPU | +1% (+8 ms) (−2% … +4%) | 5.0% |
| ✅ | page-tree | Server CPU | ±0% (±0 ms) (−10% … +10%) | 34.3% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 81–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−8 ms) (−3% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −3% (−7 ms) (−7% … +2%) | 10.0% |
| ✅ | search | TTFB | −2% (±0 ms) (−18% … +11%) | 34.9% |
| ✅ | search | Main-thread CPU | ±0% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | search | Server CPU | −8% (−10 ms) (−28% … +5%) | 27.1% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 89–97 → 88–94, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/index.ts`, `packages/editor-ext/src/lib/prosemirror-docx/schema.ts`, `packages/editor-ext/src/lib/recently-updated.ts`, `packages/editor-ext/src/lib/table/cell.ts`, `packages/editor-ext/src/lib/table/header.ts`, `packages/editor-ext/src/lib/transclusion/constants.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `883c9f0bca56d4aa9ecf747fad266b75d9703ede` at merge base `883c9f0`; PR: `ab95105e21feaa5aec32586106741539d84f8e0e` at `ab95105`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 139 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 37 s · raw samples: `result.json in the pairrun-results artifact`
</details>
