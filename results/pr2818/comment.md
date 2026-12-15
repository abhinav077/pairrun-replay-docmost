<!-- pairrun -->
## pairrun · ⚠️ 13 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 57× | 62× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/comment-actions-DbYLcxEM.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/comment-actions-DbYLcxEM.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/cover-credit-CSkzVTfx.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/label-option-BnnOarMJ.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/label-option-BnnOarMJ.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/page-list-time-DsiKraTS.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/page-state-pref-DRD-RFp-.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/page-state-pref-DRD-RFp-.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/property-converting-Cdgawtpy.js` | New request |

…and 16 more in the raw results.

ℹ️ Environment drift: TTFB in "page-tree" fell with run order on both sides (τ −0.51 base, −0.51 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | long-page | Main-thread CPU | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −1% (−6 ms) (−20% … +4%) | 16.3% |
| ✅ | long-page | Requests in all | 216, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 154–161 → 154–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | page-tree | TTFB | +2% (±0 ms) (−5% … +10%) | 12.5% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (−1% … +3%) | 5.0% |
| ✅ | page-tree | Server CPU | ±0% (±0 ms) (−7% … +14%) | 19.5% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−1% … +3%) | 10.0% |
| ✅ | search | TTFB | +5% (±0 ms) (−13% … +39%) | 45.1% |
| ✅ | search | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | ±0% (±0 ms) (−6% … +11%) | 17.5% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 92–94 → 92–95, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `053e6df1abf11acc422a3d83489ddab687534cd8` at merge base `053e6df`; PR: `9f8aee59f4fa07b3f5dcf74d9c5e7d338243e1be` at `9f8aee5`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 150 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 32 s · raw samples: `result.json in the pairrun-results artifact`
</details>
