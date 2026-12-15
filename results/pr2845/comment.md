<!-- pairrun -->
## pairrun · ⚠️ 35 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index-CzpeCJWm.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/index-CzpeCJWm.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-BKtCrtx_.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-BKtCrtx_.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 18× | 19× | `GET /assets/:hash.css` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-frame-Dzop_UU_.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/calendar-frame-Dzop_UU_.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/comment-actions-DymuTQtH.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/comment-actions-DymuTQtH.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/diagram-placeholder-BwcECa-m.js` | New request |

…and 45 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +2% (+4 ms) (−1% … +5%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−8% … +8%) | 11.5% |
| ✅ | long-page | Main-thread CPU | +1% (+16 ms) (±0% … +3%) | 5.0% |
| ✅ | long-page | Server CPU | +1% (+3 ms) (−3% … +6%) | 10.0% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 153–162 → 154–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −2% (−4 ms) (−5% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−5% … +5%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (−1 ms) (−4% … +3%) | 5.4% |
| ✅ | page-tree | Server CPU | −1% (−4 ms) (−6% … +3%) | 15.5% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +3% (+8 ms) (±0% … +7%) | 10.0% |
| ✅ | search | Main-thread CPU | +1% (+8 ms) (−1% … +3%) | 5.0% |
| ✅ | search | Server CPU | −1% (−1 ms) (−5% … +4%) | 18.5% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–94 → 90–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `2903faa36c04fe99ef25abef7bb2e59c35ccf2b8` at merge base `2903faa`; PR: `1a2d8a113cfb640b1fb4f31b33dedcb660d31779` at `1a2d8a1`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 146 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 46 s · raw samples: `result.json in the pairrun-results artifact`
</details>
