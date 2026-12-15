<!-- pairrun -->
## pairrun · ⚠️ 65 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 26× | 28× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconAlertTriangle-DCgYngnD.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconFiles-pWwigjZ_.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconInfoCircle-aEETkrkJ.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/auth-service-BLwTsDev.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index-BAWIxLrY.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/index-BAWIxLrY.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/use-clipboard-vPuHJwmu.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/use-clipboard-vPuHJwmu.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/workspace-service-byvLzcrz.js` | New request |

…and 106 more in the raw results.

ℹ️ TTFB in "long-page" fell with run order on PR only (τ −0.53), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "page-tree" fell with run order on base only (τ −0.62), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "page-tree" fell with run order on base only (τ −0.56), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−2% … +5%) | 10.0% |
| ✅ | long-page | TTFB | −5% (±0 ms) (−28% … +3%) | 28.2% |
| ✅ | long-page | Main-thread CPU | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | −3% (−12 ms) (−19% … +14%) | 28.5% |
| ✅ | long-page | Requests in all | 216, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 149–158 → 155–160, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +2% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | +1% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | +1% (+1 ms) (−10% … +18%) | 31.8% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 85–88, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −2% (−4 ms) (−5% … +2%) | 10.0% |
| ✅ | search | TTFB | −10% (±0 ms) (−22% … +13%) | 38.3% |
| ✅ | search | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | search | Server CPU | +4% (+8 ms) (−29% … +52%) | 59.4% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–97 → 90–99, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `20d83980af7df8aeeb2e5b3a14a264b19360d2fa` at merge base `20d8398`; PR: `dc9c8f3e320eac2951d913cf3eea217e32bc6a0f` at `dc9c8f3`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 15 s · raw samples: `result.json in the pairrun-results artifact`
</details>
