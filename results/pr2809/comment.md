<!-- pairrun -->
## pairrun · ✅ 24 passed

ℹ️ LCP in "search" fell with run order on base only (τ −0.54), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: FCP in "search" fell with run order on both sides (τ −0.55 base, −0.50 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ TTFB in "search" fell with run order on base only (τ −0.50), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −1% (±0 ms) (−10% … +11%) | 21.9% |
| ✅ | long-page | Main-thread CPU | ±0% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | +4% (+23 ms) (−6% … +18%) | 20.5% |
| ✅ | long-page | Requests in all | 210, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 151–158 → 148–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−6 ms) (−5% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | −2% (±0 ms) (−10% … +10%) | 30.8% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −15% (−28 ms) (−34% … −1%) | 30.7% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 81–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | search | TTFB | −29% (−1 ms) (−47% … −7%) | 59.9% |
| ✅ | search | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | −8% (−16 ms) (−28% … +2%) | 23.5% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–91 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `b6ce754f8be662d32bedb3bd042ab19210763ad4` at merge base `b6ce754`; PR: `094b50a0b2931f13ca7fa14fa6d9d0520de22155` at `094b50a`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 132 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 57 s · raw samples: `result.json in the pairrun-results artifact`
</details>
