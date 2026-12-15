<!-- pairrun -->
## pairrun · ✅ 24 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ℹ️ | long-page · open long page | Requests | 92× | 91× | `GET /assets/:hash.js` | Fewer requests |

ℹ️ Environment drift: LCP in "long-page" fell with run order on both sides (τ −0.57 base, −0.51 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "long-page" fell with run order on both sides (τ −0.58 base, −0.47 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "long-page" fell with run order on both sides (τ −0.53 base, −0.49 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ LCP in "page-tree" fell with run order on base only (τ −0.62), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "page-tree" fell with run order on base only (τ −0.67), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "search" fell with run order on base only (τ −0.71), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "search" fell with run order on base only (τ −0.58), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>24 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−6 ms) (−4% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −3% (±0 ms) (−10% … +4%) | 11.5% |
| ✅ | long-page | Main-thread CPU | ±0% (+8 ms) (−1% … +2%) | 5.0% |
| 🟢 | long-page | Server CPU | −19% (−113 ms) (−25% … −6%) | 17.8% |
| ✅ | long-page | Requests in all | 206 → 205 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 151–158 → 149–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +2% (+12 ms) (±0% … +4%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +3% (+10 ms) (−1% … +7%) | 10.0% |
| ✅ | page-tree | TTFB | −4% (±0 ms) (−8% … +2%) | 16.4% |
| ✅ | page-tree | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | +4% (+8 ms) (−23% … +45%) | 52.2% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 81–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | search | TTFB | −12% (−1 ms) (−43% … +35%) | 78.7% |
| ✅ | search | Main-thread CPU | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | search | Server CPU | −4% (−7 ms) (−18% … +12%) | 33.7% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–94 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `419ef4e1192f3bb1cfc2965f45e4f9c2be9e6b14` at merge base `419ef4e`; PR: `d8cca41906e2b3444cd1651bb50c72f5e641ed45` at `d8cca41`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 135 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 17 s · raw samples: `result.json in the pairrun-results artifact`
</details>
