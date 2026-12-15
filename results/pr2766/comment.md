<!-- pairrun -->
## pairrun · ⚠️ 22 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/home-tab-atom-BDAzkzeQ.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/home-tab-atom-BDAzkzeQ.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-archived-notice-BjcROQpw.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-archived-notice-BjcROQpw.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 60× | 63× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-skeleton-BOAidW_L.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/calendar-skeleton-BOAidW_L.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/page-state-pref-CyRgqGms.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/page-state-pref-CyRgqGms.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/space-archived-notice-BjcROQpw.js` | New request |

…and 27 more in the raw results.

ℹ️ LCP in "long-page" fell with run order on base only (τ −0.56), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | long-page | TTFB | −2% (±0 ms) (−10% … +8%) | 16.4% |
| ✅ | long-page | Main-thread CPU | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | −3% (−13 ms) (−23% … +8%) | 35.0% |
| ✅ | long-page | Requests in all | 205, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 152–158 → 149–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +3% (+7 ms) (−1% … +7%) | 10.0% |
| ✅ | page-tree | TTFB | −5% (±0 ms) (−18% … +6%) | 20.2% |
| ✅ | page-tree | Main-thread CPU | +1% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−6 ms) (−3% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−4 ms) (−5% … +2%) | 10.0% |
| ✅ | search | TTFB | −9% (±0 ms) (−23% … +2%) | 60.4% |
| ✅ | search | Main-thread CPU | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | search | Server CPU | +1% (+3 ms) (−29% … +32%) | 52.1% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–99 → 88–97, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a06cca0b15c05b5f9fbf3b3d9ca7d1ab3d72def1` at merge base `a06cca0`; PR: `1bb0c6ca10fbf7cb6606229520565f3e54bc12c5` at `1bb0c6c`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 5 s · raw samples: `result.json in the pairrun-results artifact`
</details>
