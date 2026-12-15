<!-- pairrun -->
## pairrun · ⚠️ 9 warnings · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 65× | 66× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/comment-actions-BpGOxrNU.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/comment-actions-BpGOxrNU.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/mention-view-DyDhcP-Q.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/mention-view-DyDhcP-Q.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/page-state-pref-Clp_axkP.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/page-state-pref-Clp_axkP.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/property-type.registry-DMEFHinm.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/property-type.registry-DMEFHinm.js` | Not compressed |
| ❔ | long-page | TTFB | 2 ms | 2 ms | +3% (±0 ms) (−3% … +12%) | Inconclusive |

…and 6 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +2% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | long-page | Main-thread CPU | ±0% (−5 ms) (−2% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −4% (−17 ms) (−22% … +6%) | 26.6% |
| ✅ | long-page | Requests in all | 209, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 152–158 → 149–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+4 ms) (−1% … +4%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +2% (+4 ms) (−1% … +7%) | 10.0% |
| ✅ | page-tree | TTFB | −5% (±0 ms) (−13% … +6%) | 33.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | search | TTFB | +3% (±0 ms) (−15% … +22%) | 72.4% |
| ✅ | search | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +3% (+5 ms) (−31% … +54%) | 60.1% |
| ✅ | search | Requests in all | 72, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–97 → 88–97, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `34ad08782531e70fcad341300e26b90d20faaca1` at merge base `34ad087`; PR: `f50990c4dfca748ac7fff1515852c8c4be996bcb` at `f50990c`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 40 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 8 s · raw samples: `result.json in the pairrun-results artifact`
</details>
