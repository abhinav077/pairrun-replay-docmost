<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | long-page | TTFB | +2% (±0 ms) (−7% … +14%) | 14.6% |
| ✅ | long-page | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | −3% (−15 ms) (−21% … +27%) | 38.7% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 155–162 → 154–161, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−2% … +3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−4% … +5%) | 10.0% |
| ✅ | page-tree | TTFB | −12% (±0 ms) (−24% … +7%) | 42.7% |
| ✅ | page-tree | Main-thread CPU | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | Server CPU | −3% (−7 ms) (−24% … +28%) | 43.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−8 ms) (−4% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−3 ms) (−5% … +4%) | 10.0% |
| ✅ | search | TTFB | −1% (±0 ms) (−50% … +60%) | 121.3% |
| ✅ | search | Main-thread CPU | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | search | Server CPU | −11% (−25 ms) (−26% … +10%) | 36.5% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 92–94 → 91–93, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/base-formula/src/index.client.ts`, `packages/base-formula/src/index.server.ts`, `packages/base-formula/src/timeline/dependency-shift.ts`, `packages/base-formula/src/timeline/index.ts`, `packages/base-formula/src/timeline/range.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `d54688c7b180fafebc384cc89b3328d66d6a6395` at merge base `d54688c`; PR: `bb5eb99d77051fb13b4be7d3151ae997c6f1dc84` at `bb5eb99`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 133 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 16 s · raw samples: `result.json in the pairrun-results artifact`
</details>
