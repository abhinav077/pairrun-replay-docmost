<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | search | TTFB | 2 ms | 3 ms | +10% (±0 ms) (−10% … +82%) | Inconclusive |
| ❔ | search | Server CPU | 138 ms | 152 ms | +4% (+6 ms) (−3% … +27%) | Inconclusive |
| ℹ️ | long-page · open space | Requests | 46× | 45× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | long-page · open long page | Requests | 94× | 92× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | page-tree · open space | Requests | 46× | 45× | `GET /assets/:hash.js` | Fewer requests |
| ℹ️ | search · open space | Requests | 46× | 45× | `GET /assets/:hash.js` | Fewer requests |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−1% … +4%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−10% … +23%) | 28.3% |
| ✅ | long-page | Main-thread CPU | +1% (+14 ms) (±0% … +3%) | 5.0% |
| ✅ | long-page | Server CPU | +1% (+6 ms) (−21% … +28%) | 36.4% |
| ✅ | long-page | Requests in all | 209 → 206 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 152–158 → 148–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−4 ms) (−3% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−4 ms) (−6% … +3%) | 10.0% |
| ✅ | page-tree | TTFB | −7% (±0 ms) (−23% … +3%) | 31.5% |
| ✅ | page-tree | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −2% (−4 ms) (−27% … +46%) | 52.1% |
| ✅ | page-tree | Requests in all | 71 → 70 (see the table above) | any change in every run |
| ✅ | page-tree | Queries in all | 85–87 → 82–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +3% (+9 ms) (±0% … +6%) | 10.0% |
| ✅ | search | Main-thread CPU | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | search | Requests in all | 72 → 71 (see the table above) | any change in every run |
| ✅ | search | Queries in all | 87–91 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `6dbef614e580ffeca46c04c92bfc256131952a2a` at merge base `6dbef61`; PR: `9accee53458291c51c47399e18e490f29bc24038` at `9accee5`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 143 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 20 s · raw samples: `result.json in the pairrun-results artifact`
</details>
