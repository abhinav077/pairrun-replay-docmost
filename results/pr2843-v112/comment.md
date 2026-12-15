<!-- pairrun -->
## pairrun · ⚠️ 2 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/utils-Duzrrsum.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/utils-Duzrrsum.js` | Not compressed |
| ❔ | search | TTFB | 2 ms | 2 ms | +6% (±0 ms) (±0% … +15%) | Inconclusive |
| ℹ️ | long-page · open long page | Requests | 93× | 92× | `GET /assets/:hash.js` | Fewer requests |

ℹ️ 2 pairs left out: the CPU speed check just before them was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ TTFB in "long-page" fell with run order on base only (τ −0.59), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −4% (±0 ms) (−10% … +3%) | 13.7% |
| ✅ | long-page | Main-thread CPU | +1% (+10 ms) (−1% … +3%) | 5.0% |
| ✅ | long-page | Server CPU | −4% (−10 ms) (−8% … −1%) | 10.0% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 155–162 → 154–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −3% (−17 ms) (−5% … −1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −3% (−7 ms) (−8% … ±0%) | 10.0% |
| ✅ | page-tree | TTFB | +6% (±0 ms) (−2% … +9%) | 14.2% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (−3% … +3%) | 5.0% |
| ✅ | page-tree | Server CPU | +3% (+7 ms) (±0% … +6%) | 21.7% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+3 ms) (−2% … +4%) | 10.0% |
| ✅ | search | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | search | Server CPU | +3% (+3 ms) (−2% … +10%) | 10.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–94 → 90–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `8072c1d64af1c494d8e17e09868e25a59daa1af7` at merge base `8072c1d`; PR: `e19d5c4c0dba3225fd27f00f0c49bb201eb4c6ba` at `e19d5c4`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 132 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 16 s · raw samples: `result.json in the pairrun-results artifact`
</details>
