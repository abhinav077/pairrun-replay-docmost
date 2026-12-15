<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | page-tree | Server CPU | 329 ms | 345 ms | +3% (+10 ms) (−2% … +49%) | Inconclusive |

ℹ️ TTFB in "long-page" fell with run order on base only (τ −0.58), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "search" fell with run order on base only (τ −0.53), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −2% (±0 ms) (−9% … +6%) | 12.2% |
| ✅ | long-page | Main-thread CPU | +1% (+12 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −7% (−28 ms) (−15% … −1%) | 12.2% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 154–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+9 ms) (−1% … +3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +2% (+8 ms) (−1% … +5%) | 10.0% |
| ✅ | page-tree | TTFB | +3% (±0 ms) (−7% … +13%) | 22.5% |
| ✅ | page-tree | Main-thread CPU | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 84–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | search | TTFB | +2% (±0 ms) (−9% … +12%) | 28.6% |
| ✅ | search | Main-thread CPU | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | search | Server CPU | −3% (−5 ms) (−18% … +3%) | 21.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 89–94 → 91–94, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/transclusion/transclusion-source.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0e46d586e114b7bf7cf94d60365c82eb6f152b2a` at merge base `0e46d58`; PR: `bc4da97d9e08d58a8034ffd36cebd02955f0e8c4` at `bc4da97`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 135 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 22 s · raw samples: `result.json in the pairrun-results artifact`
</details>
