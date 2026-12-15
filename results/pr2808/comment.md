<!-- pairrun -->
## pairrun · ⚠️ 62 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconCheck-BTgYclIp.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconFiles-BFrRSU-m.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconInfoCircle-CpkM__XI.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/auth-service-UBcnCFLK.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/axios-DNDAEuFI.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/copy-button-BFwPuCeO.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index-DCqXhp_H.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/index-DCqXhp_H.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-archived-notice-BarWTeDz.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-archived-notice-BarWTeDz.js` | Not compressed |

…and 104 more in the raw results.

ℹ️ TTFB in "long-page" fell with run order on base only (τ −0.61), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "search" fell with run order on base only (τ −0.53), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−6% … +11%) | 14.7% |
| ✅ | long-page | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −15% (−72 ms) (−28% … +2%) | 26.1% |
| ✅ | long-page | Requests in all | 210, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 150–158 → 148–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−4% … +3%) | 10.0% |
| ✅ | page-tree | TTFB | −2% (±0 ms) (−10% … +10%) | 18.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 81–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +3% (+8 ms) (+1% … +7%) | 10.0% |
| ✅ | search | TTFB | +3% (±0 ms) (−18% … +33%) | 51.8% |
| ✅ | search | Main-thread CPU | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | search | Server CPU | +2% (+2 ms) (−3% … +11%) | 17.6% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–91 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `141ad470fd006974479997ffa9993428823d98bb` at merge base `141ad47`; PR: `f8ca27272e69209ded121635d64e54f131efab45` at `f8ca272`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 141 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 28 s · raw samples: `result.json in the pairrun-results artifact`
</details>
