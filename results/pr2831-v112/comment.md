<!-- pairrun -->
## pairrun · ⚠️ 2 warnings · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-menu-D_QTQKKA.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/excalidraw-menu-D_QTQKKA.js` | Not compressed |
| ℹ️ | long-page · open long page | Requests | 93× | 92× | `GET /assets/:hash.js` | Fewer requests |

ℹ️ FCP in "long-page" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−4% … +2%) | 10.0% |
| ✅ | long-page | TTFB | +4% (±0 ms) (−9% … +16%) | 19.2% |
| ✅ | long-page | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | Server CPU | −2% (−6 ms) (−5% … ±0%) | 10.0% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 155–162 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−8 ms) (−3% … ±0%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −2% (−4 ms) (−6% … +1%) | 10.0% |
| ✅ | page-tree | TTFB | −1% (±0 ms) (−10% … +10%) | 13.0% |
| ✅ | page-tree | Main-thread CPU | +1% (+5 ms) (±0% … +2%) | 5.0% |
| ✅ | page-tree | Server CPU | +5% (+13 ms) (+2% … +7%) | 10.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 84–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−2% … +2%) | 10.0% |
| ✅ | search | TTFB | +1% (±0 ms) (−6% … +12%) | 18.0% |
| ✅ | search | Main-thread CPU | +1% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | search | Server CPU | +4% (+5 ms) (+2% … +7%) | 10.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–95 → 91–95, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c61b761d7f9edc7b4dfcbed8b97b57be1d1e160b` at merge base `c61b761`; PR: `389653f0e88f4f1b49ed62e3ef37cab911c8b130` at `389653f`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 40 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 14 s · raw samples: `result.json in the pairrun-results artifact`
</details>
