<!-- pairrun -->
## pairrun · ⚠️ 20 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/home-tab-atom-DFC_iMtT.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/home-tab-atom-DFC_iMtT.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-page-skeleton-awqFGwzt.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-page-skeleton-awqFGwzt.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/page-state-pref-mkXTZSRy.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/page-state-pref-mkXTZSRy.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/share-query-XxfWEAbT.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/share-query-XxfWEAbT.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/utils-BZqgfO-w.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/utils-BZqgfO-w.js` | Not compressed |

…and 21 more in the raw results.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−4 ms) (−5% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −3% (±0 ms) (−10% … +2%) | 15.5% |
| ✅ | long-page | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | Requests in all | 205, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 148–158 → 150–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (±0 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +1% (+2 ms) (−4% … +3%) | 10.0% |
| ✅ | page-tree | TTFB | +5% (±0 ms) (−10% … +19%) | 26.3% |
| ✅ | page-tree | Main-thread CPU | ±0% (±0 ms) (−1% … +3%) | 5.0% |
| ✅ | page-tree | Server CPU | −4% (−6 ms) (−24% … +1%) | 28.1% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 82–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | search | TTFB | −9% (±0 ms) (−23% … +7%) | 73.4% |
| ✅ | search | Main-thread CPU | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Server CPU | −6% (−9 ms) (−15% … −2%) | 16.6% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–93 → 88–95, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `4cc3d0c3812c8c7bb67ae48efc6e0f048d0dc5b0` at merge base `4cc3d0c`; PR: `850e744ccfb0f10885e783a7412b69c48e0dd87f` at `850e744`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 169 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 36 s · raw samples: `result.json in the pairrun-results artifact`
</details>
