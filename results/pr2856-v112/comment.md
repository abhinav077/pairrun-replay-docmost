<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ Environment drift: TTFB in "page-tree" fell with run order on both sides (τ −0.60 base, −0.58 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −2% (−4 ms) (−3% … ±0%) | 10.0% |
| ✅ | long-page | TTFB | −11% (±0 ms) (−20% … −3%) | 16.9% |
| ✅ | long-page | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | Server CPU | +1% (+2 ms) (−2% … +4%) | 13.9% |
| ✅ | long-page | Requests in all | 215, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 157–161 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −3% (−14 ms) (−4% … −1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −4% (−11 ms) (−7% … ±0%) | 10.0% |
| ✅ | page-tree | TTFB | +4% (±0 ms) (−9% … +15%) | 17.7% |
| ✅ | page-tree | Main-thread CPU | +1% (+5 ms) (±0% … +2%) | 5.0% |
| ✅ | page-tree | Server CPU | +4% (+12 ms) (+2% … +7%) | 16.3% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | search | TTFB | −2% (±0 ms) (−17% … +15%) | 22.5% |
| ✅ | search | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +5% (+6 ms) (±0% … +12%) | 16.8% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–94 → 92–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0753985c2c3a2fa966256d1b14028b9f213ce055` at merge base `0753985`; PR: `303ea054edecfa13121a946b2e6702dc19900311` at `303ea05`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 13 s · raw samples: `result.json in the pairrun-results artifact`
</details>
