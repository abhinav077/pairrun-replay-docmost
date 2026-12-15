<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +2% (+4 ms) (±0% … +3%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−10% … +13%) | 28.5% |
| ✅ | long-page | Main-thread CPU | ±0% (+5 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | +6% (+17 ms) (+2% … +10%) | 10.0% |
| ✅ | long-page | Requests in all | 215, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 157–162 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | ±0% (±0 ms) (−4% … +6%) | 10.0% |
| ✅ | page-tree | TTFB | +6% (±0 ms) (−9% … +15%) | 18.8% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (±0% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −2% (−5 ms) (−4% … ±0%) | 21.3% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−2% … +2%) | 10.0% |
| ✅ | search | TTFB | −5% (±0 ms) (−14% … +4%) | 13.6% |
| ✅ | search | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +2% (+2 ms) (−4% … +7%) | 18.6% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–94 → 91–94, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/details/details.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `eb70bf3381bcb40b8ee7f0027cbace075e339494` at merge base `eb70bf3`; PR: `21193119392ddc5a1030d9334f8aebffa2a55ec9` at `2119311`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 17 s · raw samples: `result.json in the pairrun-results artifact`
</details>
