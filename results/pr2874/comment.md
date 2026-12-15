<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | page-tree | Server CPU | 361 ms | 340 ms | −2% (−8 ms) (−5% … +41%) | Inconclusive |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +4%) | 10.0% |
| ✅ | long-page | TTFB | −6% (±0 ms) (−16% … +6%) | 35.6% |
| ✅ | long-page | Main-thread CPU | +2% (+27 ms) (±0% … +4%) | 5.0% |
| ✅ | long-page | Server CPU | +3% (+10 ms) (−4% … +7%) | 14.3% |
| ✅ | long-page | Requests in all | 245, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 135–142 → 136–142, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +3% (+18 ms) (+1% … +4%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +4% (+16 ms) (±0% … +8%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−7% … +7%) | 13.3% |
| ✅ | page-tree | Main-thread CPU | ±0% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | page-tree | Requests in all | 78, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 73–76 → 73–77, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−10 ms) (−3% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −2% (−6 ms) (−5% … +1%) | 10.0% |
| ✅ | search | TTFB | −4% (±0 ms) (−17% … +3%) | 16.4% |
| ✅ | search | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | −4% (−6 ms) (−37% … ±0%) | 28.4% |
| ✅ | search | Requests in all | 79, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 75–81 → 78–82, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `77de84acfed8ed26f1de5caf1c8bfa6cd7d29371` at merge base `77de84a`; PR: `992a2adca23688567b26a9d96912b7632de4d9d3` at `992a2ad`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 149 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 55 s · raw samples: `result.json in the pairrun-results artifact`
</details>
