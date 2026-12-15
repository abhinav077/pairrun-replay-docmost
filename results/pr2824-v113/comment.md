<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | page-tree | TTFB | 2 ms | 2 ms | +4% (±0 ms) (−7% … +19%) | Inconclusive |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+4 ms) (−1% … +3%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−9% … +8%) | 13.2% |
| ✅ | long-page | Main-thread CPU | ±0% (−6 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | +2% (+10 ms) (−7% … +26%) | 26.6% |
| ✅ | long-page | Requests in all | 216, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 155–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−6 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | ±0% (−2 ms) (−4% … +3%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −2% (−4 ms) (−23% … +10%) | 33.8% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+3 ms) (−2% … +3%) | 10.0% |
| ✅ | search | TTFB | +11% (±0 ms) (−7% … +45%) | 45.6% |
| ✅ | search | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | ±0% (±0 ms) (−6% … +12%) | 32.6% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 92–94 → 92–93, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f5dc1cb993fa01d865532db0e285c4822f25a355` at merge base `f5dc1cb`; PR: `db6ec49dababff232ab746ad52551bcf3b23737d` at `db6ec49`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 154 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 59 s · raw samples: `result.json in the pairrun-results artifact`
</details>
