<!-- pairrun -->
## pairrun · ⚠️ 27 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-archived-notice-BKzVs-Wf.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-archived-notice-BKzVs-Wf.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-CHeDcKcu.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-CHeDcKcu.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/base-view-CPJhLUmJ.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/base-view-CPJhLUmJ.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/cover-credit-WFWfodXU.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/microsoft-fullscreen-modal-zpBIfVhj.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/microsoft-fullscreen-modal-zpBIfVhj.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/page-CzNpYkHc.js` | New request |

…and 30 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−2% … +2%) | 10.0% |
| ✅ | long-page | TTFB | −2% (±0 ms) (−15% … +5%) | 19.0% |
| ✅ | long-page | Main-thread CPU | +1% (+22 ms) (±0% … +3%) | 5.0% |
| ✅ | long-page | Requests in all | 205, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 150–158 → 149–156, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−4 ms) (−3% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−4 ms) (−4% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | +1% (±0 ms) (−17% … +17%) | 54.4% |
| ✅ | page-tree | Main-thread CPU | +1% (+7 ms) (±0% … +2%) | 5.0% |
| ✅ | page-tree | Server CPU | −6% (−11 ms) (−33% … +10%) | 39.4% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 81–87 → 83–86, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−4 ms) (−3% … +2%) | 10.0% |
| ✅ | search | TTFB | −41% (−3 ms) (−64% … −2%) | 99.2% |
| ✅ | search | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | search | Server CPU | −4% (−7 ms) (−16% … +6%) | 21.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–91 → 88–90, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `ede555bb8ddc89c749a942c0a3fc380d5ee40849` at merge base `ede555b`; PR: `7c3d09ede1ae171a4c8e9ae620bed3c650fd7ea9` at `7c3d09e`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 131 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 12 s · raw samples: `result.json in the pairrun-results artifact`
</details>
