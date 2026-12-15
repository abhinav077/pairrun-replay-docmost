<!-- pairrun -->
## pairrun · ⚠️ 30 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-BSDeATxE.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-BSDeATxE.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-page-skeleton-CRq-VxpS.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-page-skeleton-CRq-VxpS.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-skeleton-CmPRhSg_.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/calendar-skeleton-CmPRhSg_.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/cover-credit-DSPcXOff.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/diagram-actions-menu-DD-lHeUt.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/diagram-actions-menu-DD-lHeUt.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-editor-fFT_TMxz.js` | New request |

…and 37 more in the raw results.

ℹ️ LCP in "long-page" fell with run order on base only (τ −0.54), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "long-page" fell with run order on base only (τ −0.57), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "search" fell with run order on PR only (τ −0.50), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "search" fell with run order on base only (τ −0.68), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−4 ms) (−4% … +2%) | 10.0% |
| ✅ | long-page | TTFB | −3% (±0 ms) (−10% … +3%) | 11.3% |
| ✅ | long-page | Main-thread CPU | ±0% (−7 ms) (−3% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | +1% (+2 ms) (−3% … +4%) | 10.0% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–161 → 152–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−7% … +5%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | +1% (+4 ms) (−1% … +4%) | 19.1% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–89 → 84–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | search | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Server CPU | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 89–94 → 89–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `39d053795194730aae998b4978cc11788a08fc4a` at merge base `39d0537`; PR: `1d3c53b2576c88ffe8726eaf1303eec6073d21d7` at `1d3c53b`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 178 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 52 s · raw samples: `result.json in the pairrun-results artifact`
</details>
