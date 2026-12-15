<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | long-page | Server CPU | 436 ms | 464 ms | +7% (+30 ms) (+1% … +29%) | Inconclusive |

ℹ️ TTFB in "long-page" fell with run order on base only (τ −0.57), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −2% (−5 ms) (−5% … +2%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−9% … +11%) | 15.3% |
| ✅ | long-page | Main-thread CPU | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Requests in all | 209, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 148–158 → 150–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−8 ms) (−3% … ±0%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −2% (−6 ms) (−6% … ±0%) | 10.0% |
| ✅ | page-tree | TTFB | −3% (±0 ms) (−15% … +8%) | 17.4% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (±0% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | +1% (+1 ms) (−28% … +7%) | 29.8% |
| ✅ | page-tree | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 81–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | search | TTFB | +3% (±0 ms) (−8% … +15%) | 35.9% |
| ✅ | search | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | ±0% (±0 ms) (−35% … +57%) | 64.5% |
| ✅ | search | Requests in all | 72, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–99 → 88–97, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `34ad08782531e70fcad341300e26b90d20faaca1` at merge base `34ad087`; PR: `f50990c4dfca748ac7fff1515852c8c4be996bcb` at `f50990c`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 11 s · raw samples: `result.json in the pairrun-results artifact`
</details>
