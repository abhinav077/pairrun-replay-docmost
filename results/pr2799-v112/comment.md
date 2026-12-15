<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ LCP in "long-page" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−2% … +2%) | 10.0% |
| ✅ | long-page | TTFB | +2% (±0 ms) (−8% … +13%) | 16.5% |
| ✅ | long-page | Main-thread CPU | −1% (−16 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | +2% (+11 ms) (−3% … +7%) | 12.3% |
| ✅ | long-page | Requests in all | 210, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 149–158 → 148–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | page-tree | TTFB | +1% (±0 ms) (−7% … +10%) | 14.9% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −4% (−6 ms) (−12% … +3%) | 15.9% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−4 ms) (−3% … +3%) | 10.0% |
| ✅ | search | TTFB | −19% (−1 ms) (−55% … +37%) | 118.5% |
| ✅ | search | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | −6% (−12 ms) (−11% … +1%) | 10.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–91 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1302c308abce6d725b044dd39261627beecf0561` at merge base `1302c30`; PR: `f7d407e8a63c716f4a4410b98e3ed1cf0e432e0e` at `f7d407e`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 131 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 3 s · raw samples: `result.json in the pairrun-results artifact`
</details>
