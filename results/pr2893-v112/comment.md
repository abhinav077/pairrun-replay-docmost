<!-- pairrun -->
## pairrun · ⚠️ 2 warnings · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 26× | 27× | `GET /assets/:hash.css` | More requests |
| ⚠️ | long-page · open long page | Requests | 99× | 100× | `GET /assets/:hash.js` | More requests |

📍 **long-page · open long page** · More requests `GET /assets/:hash.css` → `apps/client/src/ee/page-properties/page-properties-panel.tsx:34` *(in your diff)*

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −2% (−6 ms) (−4% … ±0%) | 10.0% |
| ✅ | long-page | TTFB | −4% (±0 ms) (−10% … +5%) | 12.4% |
| ✅ | long-page | Main-thread CPU | +1% (+12 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | ±0% (+1 ms) (−4% … +13%) | 15.6% |
| ✅ | long-page | Requests in all | 228 → 230 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 132–139 → 133–141, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−8 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−4 ms) (−6% … +3%) | 10.0% |
| ✅ | page-tree | TTFB | +5% (±0 ms) (−6% … +17%) | 18.3% |
| ✅ | page-tree | Main-thread CPU | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −3% (−9 ms) (−38% … +2%) | 42.1% |
| ✅ | page-tree | Requests in all | 74, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 73–76 → 73–76, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−2% … +5%) | 10.0% |
| ✅ | search | TTFB | −13% (±0 ms) (−25% … ±0%) | 21.6% |
| ✅ | search | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +2% (+3 ms) (−1% … +9%) | 19.9% |
| ✅ | search | Requests in all | 75, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 77–81 → 77–81, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `47c63c33305ee5444a39e785daac6dc5f0abf122` at merge base `47c63c3`; PR: `3fe652401300f5075e04b5f74591ac5437959d62` at `3fe6524`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 29 s · raw samples: `result.json in the pairrun-results artifact`
</details>
