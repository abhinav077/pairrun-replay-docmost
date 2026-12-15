<!-- pairrun -->
## pairrun · ⚠️ 33 warnings · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/page-list-icon-BddDWXFz.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-DACeVoTk.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-DACeVoTk.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-page-skeleton-D_FZb-U-.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-page-skeleton-D_FZb-U-.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 15× | 16× | `GET /assets/:hash.css` | More requests |
| ⚠️ | long-page · open long page | Requests | 62× | 65× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/extensions-ByIfAPxT.css` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/extensions-ByIfAPxT.css` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/label.:hash.js` | New request |

…and 40 more in the raw results.

📍 **long-page · open long page** · More requests `GET /assets/:hash.css` → `apps/client/src/features/editor/components/common/page-list-settings.tsx:18` *(in your diff)*

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−6 ms) (−3% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −3% (−8 ms) (−6% … ±0%) | 10.0% |
| ✅ | long-page | TTFB | −4% (±0 ms) (−16% … +8%) | 19.7% |
| ✅ | long-page | Main-thread CPU | +1% (+11 ms) (±0% … +3%) | 5.0% |
| ✅ | long-page | Server CPU | −2% (−10 ms) (−24% … +13%) | 33.8% |
| ✅ | long-page | Requests in all | 206 → 211 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 150–158 → 150–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −2% (−6 ms) (−5% … ±0%) | 10.0% |
| ✅ | page-tree | TTFB | −15% (±0 ms) (−34% … −3%) | 38.2% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | +2% (+2 ms) (−7% … +12%) | 29.1% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−4% … +2%) | 10.0% |
| ✅ | search | TTFB | −5% (±0 ms) (−15% … +12%) | 43.9% |
| ✅ | search | Main-thread CPU | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Server CPU | +3% (+5 ms) (−30% … +47%) | 58.4% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–97 → 87–97, varies between runs | +5 queries or +20% in a step, in every run |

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
