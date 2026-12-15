<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | page-tree | Server CPU | 166 ms | 184 ms | +4% (+7 ms) (−3% … +29%) | Inconclusive |
| ❔ | search | TTFB | 3 ms | 4 ms | +51% (+1 ms) (+1% … +149%) | Inconclusive |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−7% … +7%) | 12.9% |
| ✅ | long-page | Main-thread CPU | −1% (−10 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | −3% (−20 ms) (−19% … +3%) | 19.0% |
| ✅ | long-page | Requests in all | 211, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 153–158 → 151–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +1% (+2 ms) (−1% … +5%) | 10.0% |
| ✅ | page-tree | TTFB | −7% (±0 ms) (−13% … +3%) | 16.6% |
| ✅ | page-tree | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 82–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+9 ms) (±0% … +4%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +2% (+8 ms) (−1% … +7%) | 10.0% |
| ✅ | search | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +6% (+10 ms) (−3% … +17%) | 20.4% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–91 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/index.ts`, `packages/editor-ext/src/lib/prosemirror-docx/schema.ts`, `packages/editor-ext/src/lib/recently-updated.ts`, `packages/editor-ext/src/lib/table/cell.ts`, `packages/editor-ext/src/lib/table/header.ts`, `packages/editor-ext/src/lib/transclusion/constants.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `883c9f0bca56d4aa9ecf747fad266b75d9703ede` at merge base `883c9f0`; PR: `ab95105e21feaa5aec32586106741539d84f8e0e` at `ab95105`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 159 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 14 s · raw samples: `result.json in the pairrun-results artifact`
</details>
