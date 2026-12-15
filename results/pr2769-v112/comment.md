<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | long-page | Server CPU | 363 ms | 468 ms | +13% (+47 ms) (±0% … +40%) | Inconclusive |

ℹ️ LCP in "long-page" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "long-page" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "long-page" fell with run order on PR only (τ −0.49), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | long-page | TTFB | +2% (±0 ms) (−7% … +13%) | 15.5% |
| ✅ | long-page | Main-thread CPU | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Requests in all | 205, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 149–158 → 148–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −2% (−5 ms) (−8% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | −6% (±0 ms) (−14% … +3%) | 17.7% |
| ✅ | page-tree | Main-thread CPU | −1% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | page-tree | Server CPU | +3% (+4 ms) (−15% … +21%) | 40.1% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −2% (−10 ms) (−4% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −3% (−8 ms) (−9% … +1%) | 10.0% |
| ✅ | search | TTFB | −5% (±0 ms) (−27% … +7%) | 27.4% |
| ✅ | search | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | search | Server CPU | −28% (−69 ms) (−51% … +3%) | 68.9% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–97 → 88–97, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/embed-provider.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1f74410512808a587d4a5a13e409d1e82d290296` at merge base `1f74410`; PR: `313c5483b06a1b558db120691e029709726aadef` at `313c548`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 22 s · raw samples: `result.json in the pairrun-results artifact`
</details>
