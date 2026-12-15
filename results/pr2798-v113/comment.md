<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | page-tree | Server CPU | 130 ms | 135 ms | +4% (+5 ms) (−8% … +52%) | Inconclusive |

ℹ️ TTFB in "long-page" fell with run order on PR only (τ −0.57), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | long-page | TTFB | −1% (±0 ms) (−8% … +6%) | 11.6% |
| ✅ | long-page | Main-thread CPU | +1% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | +3% (+14 ms) (−20% … +19%) | 31.0% |
| ✅ | long-page | Requests in all | 210, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 149–158 → 148–156, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +1% (+2 ms) (−2% … +4%) | 10.0% |
| ✅ | page-tree | TTFB | +1% (±0 ms) (−11% … +19%) | 43.1% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 82–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +4% (+10 ms) (+2% … +6%) | 10.0% |
| ✅ | search | TTFB | +14% (±0 ms) (−3% … +37%) | 38.5% |
| ✅ | search | Main-thread CPU | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | search | Server CPU | +4% (+5 ms) (−1% … +8%) | 17.6% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–91 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6973P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `e2a95493848ff25cf96effbd73a628199f1c3b7d` at merge base `e2a9549`; PR: `8bd84e4a7fe4fdeeedd28ecb07446876eca5a4cf` at `8bd84e4`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 208 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 3 s · raw samples: `result.json in the pairrun-results artifact`
</details>
