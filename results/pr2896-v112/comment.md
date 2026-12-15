<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | long-page | Server CPU | 294 ms | 295 ms | +3% (+8 ms) (−1% … +16%) | Inconclusive |
| ❔ | search | TTFB | 2 ms | 2 ms | +5% (±0 ms) (−4% … +14%) | Inconclusive |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −3% (±0 ms) (−8% … +6%) | 12.2% |
| ✅ | long-page | Main-thread CPU | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Requests in all | 245, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 134–141 → 134–140, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−4% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | +5% (±0 ms) (±0% … +12%) | 11.8% |
| ✅ | page-tree | Main-thread CPU | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | page-tree | Server CPU | −2% (−6 ms) (−30% … +1%) | 23.9% |
| ✅ | page-tree | Requests in all | 78, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 71–76 → 73–76, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+4 ms) (−1% … +3%) | 10.0% |
| ✅ | search | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | search | Server CPU | +4% (+4 ms) (−1% … +7%) | 10.0% |
| ✅ | search | Requests in all | 79, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 75–81 → 76–81, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `edebdf35587cc772723d72a44d3752ed25db4006` at merge base `edebdf3`; PR: `7a27808298bd250ef474d2374b0e4083f8cba08a` at `7a27808`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 163 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 30 s · raw samples: `result.json in the pairrun-results artifact`
</details>
