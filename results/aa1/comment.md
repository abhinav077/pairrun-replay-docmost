<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | search | TTFB | 2 ms | 2 ms | +5% (±0 ms) (−2% … +10%) | Inconclusive |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−8% … +10%) | 15.1% |
| ✅ | long-page | Main-thread CPU | ±0% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | +1% (+3 ms) (−2% … +5%) | 16.1% |
| ✅ | long-page | Requests in all | 245, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 136–141 → 134–142, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −3% (−17 ms) (−4% … −1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −4% (−17 ms) (−7% … −1%) | 10.0% |
| ✅ | page-tree | TTFB | −2% (±0 ms) (−14% … +7%) | 17.0% |
| ✅ | page-tree | Main-thread CPU | −1% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −2% (−8 ms) (−27% … +2%) | 22.2% |
| ✅ | page-tree | Requests in all | 78, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 72–76 → 72–76, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +2% (+8 ms) (±0% … +4%) | 10.0% |
| ✅ | search | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Server CPU | +3% (+4 ms) (−1% … +17%) | 23.9% |
| ✅ | search | Requests in all | 79, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 78–82 → 78–82, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `51c19c0537502bfbc13af37546fa703d700409dc` at merge base `51c19c0`; PR: `51c19c0537502bfbc13af37546fa703d700409dc` at `51c19c0`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 152 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 35 s · raw samples: `result.json in the pairrun-results artifact`
</details>
