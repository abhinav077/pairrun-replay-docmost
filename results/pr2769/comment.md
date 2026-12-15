<!-- pairrun -->
## pairrun · ⚠️ 21 warnings · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 29× | 32× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/home-tab-atom-Djg_h_Sy.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/home-tab-atom-Djg_h_Sy.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 62× | 63× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/base-view-DP_RzqDY.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/base-view-DP_RzqDY.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/cover-credit-BXLYmEhc.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/form-status-DPmcOyFv.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/form-status-DPmcOyFv.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/page-state-pref-DKWJcXCk.js` | New request |

…and 32 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−4 ms) (−2% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−4 ms) (−4% … +3%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−10% … +8%) | 15.1% |
| ✅ | long-page | Main-thread CPU | −1% (−12 ms) (−3% … +1%) | 5.0% |
| ✅ | long-page | Requests in all | 205, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 148–158 → 148–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−2% … +3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−6% … +6%) | 10.0% |
| ✅ | page-tree | TTFB | −2% (±0 ms) (−12% … +8%) | 30.9% |
| ✅ | page-tree | Main-thread CPU | ±0% (+3 ms) (−2% … +4%) | 5.0% |
| ✅ | page-tree | Server CPU | +4% (+5 ms) (−32% … +30%) | 47.2% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 82–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+8 ms) (−1% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +3% (+9 ms) (−1% … +7%) | 10.0% |
| ✅ | search | TTFB | +14% (±0 ms) (−9% … +61%) | 86.7% |
| ✅ | search | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–97 → 88–93, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/embed-provider.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1f74410512808a587d4a5a13e409d1e82d290296` at merge base `1f74410`; PR: `313c5483b06a1b558db120691e029709726aadef` at `313c548`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 137 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 51 s · raw samples: `result.json in the pairrun-results artifact`
</details>
