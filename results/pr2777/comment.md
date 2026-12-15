<!-- pairrun -->
## pairrun · ⚠️ 40 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/announcement-query-BdQx_jYl.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/announcement-query-BdQx_jYl.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-CLvilzuH.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-CLvilzuH.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-page-skeleton-BVUXsjCh.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-page-skeleton-BVUXsjCh.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 16× | 17× | `GET /assets/:hash.css` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/announcement-query-BdQx_jYl.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/base-view-D_ypraih.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/base-view-D_ypraih.js` | Not compressed |

…and 50 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−4 ms) (−4% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −4% (±0 ms) (−11% … +4%) | 11.1% |
| ✅ | long-page | Main-thread CPU | +1% (+11 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | Requests in all | 211, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 149–158 → 149–157, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−4% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | −7% (±0 ms) (−16% … +1%) | 16.9% |
| ✅ | page-tree | Main-thread CPU | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | Server CPU | −2% (−2 ms) (−22% … +7%) | 33.7% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 81–87 → 82–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−3% … +1%) | 10.0% |
| ✅ | search | TTFB | −30% (−1 ms) (−51% … −2%) | 59.2% |
| ✅ | search | Main-thread CPU | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | search | Server CPU | −4% (−5 ms) (−13% … +3%) | 24.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–91 → 89–92, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/index.ts`, `packages/editor-ext/src/lib/comment/comment-image.ts`, `packages/editor-ext/src/lib/image/image.ts`, `packages/editor-ext/src/lib/section-anchor.ts`, `packages/editor-ext/src/lib/table/cell.ts`, `packages/editor-ext/src/lib/table/header.ts`, `packages/editor-ext/src/lib/text-color.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c180b7d3e377c5a2d87dd4ad5255e0e87a7f4bc4` at merge base `c180b7d`; PR: `f2d90d1dc503ad887092cf2afc1a08f685fec15b` at `f2d90d1`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 143 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 28 s · raw samples: `result.json in the pairrun-results artifact`
</details>
