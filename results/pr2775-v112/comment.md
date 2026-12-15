<!-- pairrun -->
## pairrun · ⚠️ 5 warnings · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 19× | 20× | `GET /assets/:hash.css` | More requests |
| ⚠️ | long-page · open long page | Requests | 91× | 95× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/label.:hash.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/template.:hash.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/template.:hash.js` | Not compressed |
| ℹ️ | long-page · open long page | Requests | 1× | 0× | `GET /assets/mention-view-Bkuwtszq.js` | Removed request |
| ℹ️ | long-page · open long page | Requests | 1× | 0× | `GET /assets/template.utils-CvuvKnle.js` | Removed request |

📍 **long-page · open long page** · More requests `GET /assets/:hash.css` → `apps/client/src/features/editor/components/common/page-list-settings.tsx:18` *(in your diff)*

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (−1% … +3%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +2% (+4 ms) (−1% … +6%) | 10.0% |
| ✅ | long-page | TTFB | −9% (±0 ms) (−22% … +7%) | 25.3% |
| ✅ | long-page | Main-thread CPU | +1% (+16 ms) (±0% … +3%) | 5.0% |
| ✅ | long-page | Server CPU | +3% (+11 ms) (−10% … +29%) | 30.0% |
| ✅ | long-page | Requests in all | 206 → 211 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 147–158 → 150–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | ±0% (±0 ms) (−5% … +3%) | 10.0% |
| ✅ | page-tree | TTFB | +3% (±0 ms) (−11% … +18%) | 23.8% |
| ✅ | page-tree | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −3% (−4 ms) (−36% … +6%) | 47.2% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −2% (−4 ms) (−4% … +3%) | 10.0% |
| ✅ | search | TTFB | −12% (±0 ms) (−26% … +6%) | 61.4% |
| ✅ | search | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | −4% (−7 ms) (−35% … +24%) | 48.3% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–97 → 88–97, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/index.ts`, `packages/editor-ext/src/lib/markdown/utils/turndown.utils.ts`, `packages/editor-ext/src/lib/pages-by-label.ts`, `packages/editor-ext/src/lib/prosemirror-docx/schema.ts`, `packages/editor-ext/src/lib/table/cell.ts`, `packages/editor-ext/src/lib/table/header.ts`, `packages/editor-ext/src/lib/transclusion/constants.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `634c218d577e55e3e6a4e9db883e783c2a3ae562` at merge base `634c218`; PR: `4122ce08b6eb0f474017a7c016f81b9195b7c82b` at `4122ce0`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 19 s · raw samples: `result.json in the pairrun-results artifact`
</details>
