<!-- pairrun -->
## pairrun · ⚠️ 1 warning · ❔ 3 inconclusive · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 93× | 94× | `GET /assets/:hash.js` | More requests |
| ❔ | page-tree | Server CPU | 156 ms | 201 ms | +6% (+10 ms) (−4% … +48%) | Inconclusive |
| ❔ | search | TTFB | 2 ms | 3 ms | +38% (+1 ms) (−5% … +105%) | Inconclusive |
| ❔ | search | Server CPU | 151 ms | 168 ms | +11% (+16 ms) (+3% … +26%) | Inconclusive |
| ℹ️ | long-page · open long page | Requests | 1× | 0× | `GET /assets/mention-view-BRG_Y-83.js` | Removed request |

ℹ️ LCP in "long-page" fell with run order on PR only (τ −0.63), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: FCP in "long-page" fell with run order on both sides (τ −0.50 base, −0.60 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+4 ms) (±0% … +3%) | 10.0% |
| ✅ | long-page | TTFB | −1% (±0 ms) (−10% … +4%) | 19.5% |
| ✅ | long-page | Main-thread CPU | +1% (+20 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −4% (−21 ms) (−22% … +9%) | 28.1% |
| ✅ | long-page | Requests in all | 210, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 149–158 → 149–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +2% (+10 ms) (±0% … +4%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +2% (+8 ms) (±0% … +7%) | 10.0% |
| ✅ | page-tree | TTFB | −1% (±0 ms) (−12% … +14%) | 26.8% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | search | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–93 → 87–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `509eab3e84f9ef83d1add0eed1374df06fa2e6c0` at merge base `509eab3`; PR: `2ed76751b8c96dea42807fb1b55225546d16aa9b` at `2ed7675`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 145 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 54 s · raw samples: `result.json in the pairrun-results artifact`
</details>
