<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | page-tree | Main-thread CPU | 622 ms | 644 ms | +4% (+24 ms) (+1% … +6%) | Inconclusive |

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ LCP in "long-page" fell with run order on base only (τ −0.57), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: FCP in "long-page" fell with run order on both sides (τ −0.55 base, −0.49 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "long-page" fell with run order on both sides (τ −0.53 base, −0.59 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "search" fell with run order on both sides (τ −0.53 base, −0.67 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ TTFB in "search" fell with run order on base only (τ −0.49), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (−2% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (+1 ms) (−4% … +4%) | 10.0% |
| ✅ | long-page | TTFB | +3% (±0 ms) (−6% … +13%) | 26.9% |
| ✅ | long-page | Main-thread CPU | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −4% (−18 ms) (−23% … +3%) | 25.3% |
| ✅ | long-page | Requests in all | 205, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 148–158 → 148–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+7 ms) (−2% … +3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +3% (+9 ms) (−2% … +8%) | 10.0% |
| ✅ | page-tree | TTFB | +2% (±0 ms) (−9% … +15%) | 45.5% |
| ✅ | page-tree | Server CPU | −4% (−5 ms) (−26% … +29%) | 45.7% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 81–87 → 81–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | search | TTFB | +2% (±0 ms) (−10% … +17%) | 22.0% |
| ✅ | search | Main-thread CPU | +1% (+7 ms) (±0% … +3%) | 5.0% |
| ✅ | search | Server CPU | −1% (−1 ms) (−10% … +5%) | 23.5% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–91 → 87–91, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/table/table-view.ts`, `packages/editor-ext/src/lib/table/table.ts`, `packages/editor-ext/src/lib/table/utils/column-widths.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `800468c121c6cf7c8e4dae924529240bc14908c3` at merge base `800468c`; PR: `61e4b54acf28f293a9971be4e8f739e9386a8a3d` at `61e4b54`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 137 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 46 s · raw samples: `result.json in the pairrun-results artifact`
</details>
