<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−4 ms) (−2% … ±0%) | 10.0% |
| ✅ | long-page | TTFB | −7% (±0 ms) (−14% … ±0%) | 12.6% |
| ✅ | long-page | Main-thread CPU | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −1% (−2 ms) (−4% … +3%) | 14.7% |
| ✅ | long-page | Requests in all | 245, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 134–141 → 134–141, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +1% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−5% … +8%) | 15.6% |
| ✅ | page-tree | Main-thread CPU | −1% (−3 ms) (−2% … ±0%) | 5.0% |
| ✅ | page-tree | Server CPU | −1% (−2 ms) (−17% … +5%) | 31.2% |
| ✅ | page-tree | Requests in all | 78, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 72–76 → 72–76, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −2% (−10 ms) (−3% … −1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −4% (−11 ms) (−6% … ±0%) | 10.0% |
| ✅ | search | TTFB | −2% (±0 ms) (−10% … +8%) | 17.7% |
| ✅ | search | Main-thread CPU | −1% (−3 ms) (−2% … ±0%) | 5.0% |
| ✅ | search | Server CPU | −4% (−5 ms) (−11% … +2%) | 21.9% |
| ✅ | search | Requests in all | 79, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 76–81 → 77–81, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `51c19c0537502bfbc13af37546fa703d700409dc` at merge base `51c19c0`; PR: `51c19c0537502bfbc13af37546fa703d700409dc` at `51c19c0`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 144 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 58 s · raw samples: `result.json in the pairrun-results artifact`
</details>
