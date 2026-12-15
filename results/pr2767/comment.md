<!-- pairrun -->
## pairrun · ⚠️ 20 warnings · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/page-list-icon-CbAB_mrl.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-DqrWKJJc.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-DqrWKJJc.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 59× | 64× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-menu-BwHJ-Kha.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/excalidraw-menu-BwHJ-Kha.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/extensions-BkMYSdeA.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/extensions-BkMYSdeA.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/extensions-zcNu_ihr.css` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/extensions-zcNu_ihr.css` | Not compressed |

…and 28 more in the raw results.

ℹ️ LCP in "long-page" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "long-page" fell with run order on PR only (τ −0.66), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "long-page" fell with run order on PR only (τ −0.59), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "search" fell with run order on base only (τ −0.53), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (±0% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −2% (±0 ms) (−13% … +11%) | 35.7% |
| ✅ | long-page | Main-thread CPU | −1% (−10 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | −11% (−48 ms) (−25% … +11%) | 38.1% |
| ✅ | long-page | Requests in all | 205, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 148–158 → 151–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +2% (+9 ms) (±0% … +3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +3% (+8 ms) (±0% … +7%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | +1% (+5 ms) (±0% … +2%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−3% … +5%) | 10.0% |
| ✅ | search | TTFB | +6% (±0 ms) (−26% … +68%) | 74.1% |
| ✅ | search | Main-thread CPU | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | search | Server CPU | +8% (+15 ms) (−24% … +50%) | 56.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–98 → 89–98, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/embed.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5ca24fbdfc8c1a0083106f6930a7a7b77cd13b7f` at merge base `5ca24fb`; PR: `bcc989aa666ccc47d64dc54457916c895a02a3ae` at `bcc989a`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 40 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 20 s · raw samples: `result.json in the pairrun-results artifact`
</details>
