<!-- pairrun -->
## pairrun · ⚠️ 89 warnings · ❔ 4 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconCheck-BZHYIQov.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconFiles-B_kBXoXY.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconUpload-CpQdAjuM.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/announcement-query-CpkMJqDN.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/announcement-query-CpkMJqDN.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/api-client-CpnYPx_h.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/api-client-CpnYPx_h.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/auth-service-CGXIYNSx.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/copy-button-CcXKaXRk.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/dist-BAuisO-2.js` | New request |

…and 124 more in the raw results.

📍 **long-page · open long page** · More requests `GET /assets/:hash.css` → `apps/client/src/ee/html-block/components/html-block-editor-modal.tsx:52` *(in your diff)*

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +2% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +3% (+8 ms) (±0% … +6%) | 10.0% |
| ✅ | long-page | Main-thread CPU | +1% (+7 ms) (−2% … +3%) | 5.0% |
| ✅ | long-page | Server CPU | +2% (+5 ms) (−6% … +9%) | 14.9% |
| ✅ | long-page | Requests in all | 230 → 245 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 135–142 → 133–140, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−6 ms) (−4% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +2% (+6 ms) (−5% … +6%) | 10.0% |
| ✅ | page-tree | Server CPU | +1% (+4 ms) (−28% … +9%) | 39.1% |
| ✅ | page-tree | Requests in all | 74 → 78 (see the table above) | any change in every run |
| ✅ | page-tree | Queries in all | 71–76 → 71–76, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +2% (+4 ms) (−1% … +6%) | 10.0% |
| ✅ | search | TTFB | −2% (±0 ms) (−11% … +5%) | 12.2% |
| ✅ | search | Main-thread CPU | −1% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | search | Requests in all | 75 → 79 (see the table above) | any change in every run |
| ✅ | search | Queries in all | 77–81 → 76–81, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/index.ts`, `packages/editor-ext/src/lib/html-block.ts`, `packages/editor-ext/src/lib/markdown/utils/turndown.utils.ts`, `packages/editor-ext/src/lib/transclusion/constants.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `42291a31934c7dbdd06e3ce8835ad9b56d3cd566` at merge base `42291a3`; PR: `9dfec7ba9b52a72f83ab41965e10775abd4d2da7` at `9dfec7b`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 138 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 43 s · raw samples: `result.json in the pairrun-results artifact`
</details>
