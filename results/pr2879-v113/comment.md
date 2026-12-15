<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | search | Server CPU | 122 ms | 134 ms | +3% (+4 ms) (−2% … +57%) | Inconclusive |

ℹ️ TTFB in "page-tree" fell with run order on base only (τ −0.51), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−1% … +5%) | 10.0% |
| ✅ | long-page | TTFB | −2% (±0 ms) (−13% … +8%) | 24.6% |
| ✅ | long-page | Main-thread CPU | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −1% (−3 ms) (−5% … +3%) | 10.0% |
| ✅ | long-page | Requests in all | 225, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−8 ms) (−3% … ±0%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −4% (−13 ms) (−8% … −1%) | 10.0% |
| ✅ | page-tree | TTFB | −10% (±0 ms) (−16% … ±0%) | 15.7% |
| ✅ | page-tree | Main-thread CPU | +1% (+3 ms) (±0% … +2%) | 5.0% |
| ✅ | page-tree | Server CPU | −2% (−6 ms) (−38% … +1%) | 29.9% |
| ✅ | page-tree | Requests in all | 74, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (−1 ms) (−3% … +6%) | 10.0% |
| ✅ | search | TTFB | +3% (±0 ms) (−8% … +15%) | 21.1% |
| ✅ | search | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Requests in all | 75, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 90–94 → 91–95, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/list-item.ts`, `packages/editor-ext/src/lib/search-and-replace/search-and-replace.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `891a48695d110f678b2eb9db16c8e8ffa2b26592` at merge base `891a486`; PR: `970b20c588b82503e269bf4e9a6ceb81fdb88c7e` at `970b20c`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 33 s · raw samples: `result.json in the pairrun-results artifact`
</details>
