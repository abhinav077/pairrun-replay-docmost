<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−1% … +4%) | 10.0% |
| ✅ | long-page | TTFB | +3% (±0 ms) (−9% … +18%) | 21.8% |
| ✅ | long-page | Main-thread CPU | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | +1% (+4 ms) (−12% … +7%) | 22.5% |
| ✅ | long-page | Requests in all | 211, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 149–158 → 150–157, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −3% (−7 ms) (−6% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | +3% (±0 ms) (−3% … +11%) | 14.9% |
| ✅ | page-tree | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −7% (−9 ms) (−21% … +4%) | 35.6% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 81–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −3% (−9 ms) (−6% … ±0%) | 10.0% |
| ✅ | search | TTFB | −4% (±0 ms) (−20% … +10%) | 30.8% |
| ✅ | search | Main-thread CPU | +1% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Server CPU | −6% (−11 ms) (−41% … +26%) | 63.3% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–97 → 88–97, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/index.ts`, `packages/editor-ext/src/lib/comment/comment-image.ts`, `packages/editor-ext/src/lib/image/image.ts`, `packages/editor-ext/src/lib/section-anchor.ts`, `packages/editor-ext/src/lib/table/cell.ts`, `packages/editor-ext/src/lib/table/header.ts`, `packages/editor-ext/src/lib/text-color.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c180b7d3e377c5a2d87dd4ad5255e0e87a7f4bc4` at merge base `c180b7d`; PR: `f2d90d1dc503ad887092cf2afc1a08f685fec15b` at `f2d90d1`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 21 s · raw samples: `result.json in the pairrun-results artifact`
</details>
