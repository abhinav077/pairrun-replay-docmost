<!-- pairrun -->
## pairrun · ⚠️ 23 warnings · ❔ 3 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index-DiOnWXHC.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/index-DiOnWXHC.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-BaUJSIkY.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-BaUJSIkY.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/cover-credit-DdTvGc_9.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-menu-DsHSyzsr.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/excalidraw-menu-DsHSyzsr.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/index-DiOnWXHC.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/microsoft-fullscreen-modal-iNnehMwQ.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/microsoft-fullscreen-modal-iNnehMwQ.js` | Not compressed |

…and 29 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−4% … +2%) | 10.0% |
| ✅ | long-page | Main-thread CPU | ±0% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | Server CPU | −21% (−96 ms) (−33% … −5%) | 24.8% |
| ✅ | long-page | Requests in all | 211, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 151–158 → 149–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +2% (+12 ms) (±0% … +4%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | TTFB | +5% (±0 ms) (−2% … +15%) | 16.5% |
| ✅ | page-tree | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 82–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−2% … +4%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−12% … +16%) | 28.3% |
| ✅ | search | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +2% (+4 ms) (−35% … +53%) | 54.7% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–98 → 88–97, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/index.ts`, `packages/editor-ext/src/lib/items-by-label.ts`, `packages/editor-ext/src/lib/markdown/utils/turndown.utils.ts`, `packages/editor-ext/src/lib/prosemirror-docx/schema.ts`, `packages/editor-ext/src/lib/table/cell.ts`, `packages/editor-ext/src/lib/table/header.ts`, `packages/editor-ext/src/lib/transclusion/constants.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1eba145e4adf25dada69693d9c7265cf7dfaa69b` at merge base `1eba145`; PR: `cb37021df8bd59ee38ba8c19ea9facb64d9f796b` at `cb37021`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 18 s · raw samples: `result.json in the pairrun-results artifact`
</details>
