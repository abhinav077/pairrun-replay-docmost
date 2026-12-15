<!-- pairrun -->
## pairrun · ⚠️ 1 warning · ❔ 1 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | page-tree | Server CPU | 219 ms | 305 ms | +57% (+124 ms) (+4% … +97%) | Slower |
| ❔ | search | TTFB | 2 ms | 2 ms | +10% (±0 ms) (±0% … +19%) | Inconclusive |

ℹ️ LCP in "long-page" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | long-page | TTFB | −2% (±0 ms) (−12% … +6%) | 15.0% |
| ✅ | long-page | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | −6% (−17 ms) (−24% … −1%) | 19.8% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 157–162 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +1% (+4 ms) (−1% … +5%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−15% … +6%) | 22.1% |
| ✅ | page-tree | Main-thread CPU | +2% (+9 ms) (±0% … +3%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 84–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | search | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | +4% (+5 ms) (±0% … +8%) | 10.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 89–94 → 91–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- page-tree · open space: base `diagnostics/page-tree-base-130.step-1.png`, PR `diagnostics/page-tree-pr-131.step-1.png`
- page-tree · expand Guides: base `diagnostics/page-tree-base-130.step-2.png`, PR `diagnostics/page-tree-pr-131.step-2.png`
- page-tree · expand Guide 1: base `diagnostics/page-tree-base-130.step-3.png`, PR `diagnostics/page-tree-pr-131.step-3.png`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f6a145eae9e3979175aa94238e8230e83710dc92` at merge base `f6a145e`; PR: `7d6342eadad48f696c11497cb1428215c839d1e4` at `7d6342e`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 17 s · raw samples: `result.json in the pairrun-results artifact`
</details>
