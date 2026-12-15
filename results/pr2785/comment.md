<!-- pairrun -->
## pairrun · ⚠️ 15 warnings · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 61× | 62× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/form-status-BhjQgfYe.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/form-status-BhjQgfYe.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/label-option-CWljDybx.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/label-option-CWljDybx.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/mention-view-DsmCvlNt.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/mention-view-DsmCvlNt.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/page-CCDd-jcp.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/page-CCDd-jcp.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/page-list-time-raCISzvK.js` | New request |

…and 14 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−4 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−4% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −2% (±0 ms) (−10% … +5%) | 16.2% |
| ✅ | long-page | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −9% (−40 ms) (−27% … +11%) | 31.2% |
| ✅ | long-page | Requests in all | 211, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 149–157 → 147–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +1% (+4 ms) (−2% … +6%) | 10.0% |
| ✅ | page-tree | TTFB | −10% (±0 ms) (−18% … −4%) | 17.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −5% (−8 ms) (−15% … +27%) | 35.2% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 81–87 → 82–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +2% (+6 ms) (±0% … +4%) | 10.0% |
| ✅ | search | TTFB | +4% (±0 ms) (−31% … +38%) | 70.1% |
| ✅ | search | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | −10% (−15 ms) (−19% … −1%) | 18.7% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–93 → 88–93, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `19ebc02237540422e7ded4edff2e10f6749018c8` at merge base `19ebc02`; PR: `8292a45216d9feb10b3ed7162fe572dc27df53c6` at `8292a45`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 151 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 20 s · raw samples: `result.json in the pairrun-results artifact`
</details>
