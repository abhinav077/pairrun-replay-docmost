<!-- pairrun -->
## pairrun · ⚠️ 63 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 30× | 31× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconInfoCircle-CZyIYqif.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/copy-button-DGZmKA_3.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index-CpQq-ixa.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/index-CpQq-ixa.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-archived-notice-BMgqZoAT.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-archived-notice-BMgqZoAT.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 16× | 17× | `GET /assets/:hash.css` | More requests |
| ⚠️ | long-page · open long page | Requests | 64× | 67× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/IconArrowUp-C_teTnpN.js` | New request |

…and 102 more in the raw results.

ℹ️ TTFB in "long-page" fell with run order on base only (τ −0.56), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "search" fell with run order on base only (τ −0.57), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | long-page | TTFB | −1% (±0 ms) (−7% … +9%) | 15.9% |
| ✅ | long-page | Main-thread CPU | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | +1% (+5 ms) (−6% … +23%) | 25.4% |
| ✅ | long-page | Requests in all | 206, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 152–158 → 152–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−7 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−7 ms) (−3% … +1%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−12% … +11%) | 19.9% |
| ✅ | page-tree | Server CPU | −2% (−6 ms) (−23% … +19%) | 37.7% |
| ✅ | page-tree | Requests in all | 156–265 → 178–265, varies between runs | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+7 ms) (−2% … +4%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | search | TTFB | −10% (±0 ms) (−34% … +16%) | 56.5% |
| ✅ | search | Main-thread CPU | +1% (+5 ms) (±0% … +2%) | 5.0% |
| ✅ | search | Server CPU | −12% (−15 ms) (−38% … +6%) | 47.3% |
| ✅ | search | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–91 → 87–93, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/heading/heading.ts`, `packages/editor-ext/src/lib/utils.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `cae107c4eca60eefcbc6ef049e782b22faa474b6` at merge base `cae107c`; PR: `05a2afb0f43c6000445eecc5bc2e54c0419fddf0` at `05a2afb`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 40 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 4 s · raw samples: `result.json in the pairrun-results artifact`
</details>
