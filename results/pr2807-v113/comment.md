<!-- pairrun -->
## pairrun · ❔ 3 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | long-page | TTFB | 2 ms | 2 ms | +2% (±0 ms) (−10% … +19%) | Inconclusive |
| ❔ | long-page | Server CPU | 441 ms | 452 ms | +22% (+95 ms) (+1% … +45%) | Inconclusive |
| ❔ | search | Server CPU | 125 ms | 141 ms | +17% (+22 ms) (+5% … +51%) | Inconclusive |

ℹ️ Environment drift: TTFB in "page-tree" fell with run order on both sides (τ −0.49 base, −0.53 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | long-page | Main-thread CPU | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | Requests in all | 210, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 149–158 → 151–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −2% (−11 ms) (−5% … −1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −5% (−15 ms) (−8% … −2%) | 10.0% |
| ✅ | page-tree | TTFB | −8% (±0 ms) (−18% … ±0%) | 22.8% |
| ✅ | page-tree | Main-thread CPU | ±0% (+3 ms) (−1% … +3%) | 5.0% |
| ✅ | page-tree | Server CPU | −4% (−6 ms) (−36% … +45%) | 60.1% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 81–87 → 81–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +2% (+14 ms) (+1% … +4%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +4% (+12 ms) (+2% … +7%) | 10.0% |
| ✅ | search | TTFB | −2% (±0 ms) (−34% … +19%) | 61.4% |
| ✅ | search | Main-thread CPU | +1% (+7 ms) (±0% … +2%) | 5.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–92 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `509eab3e84f9ef83d1add0eed1374df06fa2e6c0` at merge base `509eab3`; PR: `2ed76751b8c96dea42807fb1b55225546d16aa9b` at `2ed7675`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 151 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 32 s · raw samples: `result.json in the pairrun-results artifact`
</details>
