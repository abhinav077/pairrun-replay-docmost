<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | long-page | TTFB | 2 ms | 2 ms | +5% (±0 ms) (−2% … +14%) | Inconclusive |
| ❔ | page-tree | Server CPU | 156 ms | 219 ms | +33% (+52 ms) (+2% … +63%) | Inconclusive |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | long-page | Main-thread CPU | ±0% (+2 ms) (−2% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −5% (−25 ms) (−21% … +17%) | 28.1% |
| ✅ | long-page | Requests in all | 210, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 151–158 → 150–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +2% (+14 ms) (±0% … +4%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +3% (+12 ms) (−1% … +7%) | 10.0% |
| ✅ | page-tree | TTFB | +3% (±0 ms) (−6% … +10%) | 18.9% |
| ✅ | page-tree | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 81–87 → 81–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−8 ms) (−3% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −2% (−6 ms) (−5% … +1%) | 10.0% |
| ✅ | search | TTFB | −48% (−4 ms) (−66% … −16%) | 100.9% |
| ✅ | search | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +3% (+5 ms) (−13% … +18%) | 33.6% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–93 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/base-formula/src/date/grammar.ts`, `packages/base-formula/src/date/zone.ts`, `packages/base-formula/src/eval.ts`, `packages/base-formula/src/number.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `978dce5245c82b0d669132bb4ce434bd49154d51` at merge base `978dce5`; PR: `e9bfb859b01a409cec01d96e61efe2aef2c6729e` at `e9bfb85`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 133 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 14 s · raw samples: `result.json in the pairrun-results artifact`
</details>
