<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | search | TTFB | 2 ms | 2 ms | +11% (±0 ms) (+3% … +22%) | Inconclusive |
| ❔ | search | Server CPU | 149 ms | 172 ms | +6% (+9 ms) (±0% … +51%) | Inconclusive |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−10% … +8%) | 18.6% |
| ✅ | long-page | Main-thread CPU | ±0% (+6 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | ±0% (+1 ms) (−4% … +5%) | 15.3% |
| ✅ | long-page | Requests in all | 228, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 132–139 → 133–138, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−10 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −2% (−9 ms) (−5% … +1%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−5% … +5%) | 12.4% |
| ✅ | page-tree | Main-thread CPU | −1% (−13 ms) (−3% … −1%) | 5.0% |
| ✅ | page-tree | Server CPU | −3% (−10 ms) (−32% … +3%) | 26.6% |
| ✅ | page-tree | Requests in all | 74, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 73–76 → 73–76, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+10 ms) (±0% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +3% (+11 ms) (+2% … +4%) | 10.0% |
| ✅ | search | Main-thread CPU | −1% (−9 ms) (−2% … ±0%) | 5.0% |
| ✅ | search | Requests in all | 75, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 77–81 → 78–81, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `837d66fdf24516737042fe215c63673440bf692d` at merge base `837d66f`; PR: `ef2f0ada91108c6c68d29433d1a8313e1e8c7b3f` at `ef2f0ad`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 135 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 31 s · raw samples: `result.json in the pairrun-results artifact`
</details>
