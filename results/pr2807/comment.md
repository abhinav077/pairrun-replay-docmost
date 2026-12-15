<!-- pairrun -->
## pairrun · ⚠️ 22 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 25× | 27× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-page-skeleton-DRhPCNYh.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-page-skeleton-DRhPCNYh.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 56× | 59× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-menu-B-yn-tRY.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/excalidraw-menu-B-yn-tRY.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/mention-view-YwlCHzwM.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/mention-view-YwlCHzwM.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/microsoft-fullscreen-modal-BYRtkvV-.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/microsoft-fullscreen-modal-BYRtkvV-.js` | Not compressed |

…and 32 more in the raw results.

ℹ️ TTFB in "long-page" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | long-page | TTFB | −4% (±0 ms) (−18% … +11%) | 26.1% |
| ✅ | long-page | Main-thread CPU | −1% (−17 ms) (−3% … ±0%) | 5.0% |
| ✅ | long-page | Server CPU | +4% (+20 ms) (−12% … +30%) | 31.5% |
| ✅ | long-page | Requests in all | 210, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 149–158 → 149–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−4% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | +6% (±0 ms) (−5% … +18%) | 20.1% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | +8% (+11 ms) (−19% … +48%) | 49.6% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–87 → 82–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−5% … +5%) | 10.0% |
| ✅ | search | TTFB | +5% (±0 ms) (−13% … +22%) | 64.6% |
| ✅ | search | Main-thread CPU | +1% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–97 → 88–97, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `509eab3e84f9ef83d1add0eed1374df06fa2e6c0` at merge base `509eab3`; PR: `2ed76751b8c96dea42807fb1b55225546d16aa9b` at `2ed7675`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 18 s · raw samples: `result.json in the pairrun-results artifact`
</details>
