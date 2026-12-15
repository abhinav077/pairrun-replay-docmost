<!-- pairrun -->
## pairrun · ⚠️ 21 warnings · ❔ 3 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | page-tree | Server CPU | 150 ms | 286 ms | +55% (+83 ms) (+4% … +86%) | Slower |
| ⚠️ | long-page · open space | Requests | 34× | 35× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-frame-CNpUV-IJ.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/calendar-frame-CNpUV-IJ.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-editor-CYRZK_qT.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/excalidraw-editor-CYRZK_qT.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-menu-KAtob_-Q.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/excalidraw-menu-KAtob_-Q.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/extensions-CbjrNXlS.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/extensions-CbjrNXlS.js` | Not compressed |

…and 25 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | long-page | TTFB | +3% (±0 ms) (−3% … +7%) | 10.0% |
| ✅ | long-page | Main-thread CPU | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | long-page | Requests in all | 228, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 130–138 → 130–138, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | TTFB | +6% (±0 ms) (±0% … +12%) | 13.8% |
| ✅ | page-tree | Main-thread CPU | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | page-tree | Requests in all | 74, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 73–76 → 72–76, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−2 ms) (−5% … +2%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−8% … +8%) | 12.1% |
| ✅ | search | Main-thread CPU | +1% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | search | Server CPU | −2% (−3 ms) (−33% … +3%) | 29.5% |
| ✅ | search | Requests in all | 75, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 75–81 → 78–81, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- page-tree · open space: base `diagnostics/page-tree-base-130.step-1.png`, PR `diagnostics/page-tree-pr-131.step-1.png`
- page-tree · expand Guides: base `diagnostics/page-tree-base-130.step-2.png`, PR `diagnostics/page-tree-pr-131.step-2.png`
- page-tree · expand Guide 1: base `diagnostics/page-tree-base-130.step-3.png`, PR `diagnostics/page-tree-pr-131.step-3.png`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c4e0b72bf094bbf407854fdc1cc5ef02f651f26e` at merge base `c4e0b72`; PR: `3b9593d9027813eaf0b41b41e59e713c1d9c822a` at `3b9593d`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 139 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 20 s · raw samples: `result.json in the pairrun-results artifact`
</details>
