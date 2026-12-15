<!-- pairrun -->
## pairrun · ⚠️ 7 warnings · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `POST /api/license/info` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `POST /api/license/info` | New request |
| ⚠️ | long-page · open space | Errors | never | in 20 of 20 runs | `404 POST /api/license/info` | New failed response |
| ⚠️ | page-tree · open space | Requests | 0× | 1× | `POST /api/license/info` | New request |
| ⚠️ | page-tree · open space | Errors | never | in 20 of 20 runs | `404 POST /api/license/info` | New failed response |
| ⚠️ | search · open space | Requests | 0× | 1× | `POST /api/license/info` | New request |
| ⚠️ | search · open space | Errors | never | in 20 of 20 runs | `404 POST /api/license/info` | New failed response |
| ❔ | page-tree | TTFB | 2 ms | 2 ms | +8% (±0 ms) (−4% … +19%) | Inconclusive |
| ❔ | page-tree | Server CPU | 127 ms | 171 ms | +18% (+22 ms) (−1% … +65%) | Inconclusive |
| ℹ️ | long-page · open space | Requests | 45× | 44× | `GET /assets/:hash.js` | Fewer requests |

…and 3 more in the raw results.

ℹ️ Environment drift: LCP in "long-page" fell with run order on both sides (τ −0.62 base, −0.49 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "long-page" fell with run order on both sides (τ −0.62 base, −0.53 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "long-page" fell with run order on both sides (τ −0.48 base, −0.57 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ TTFB in "page-tree" fell with run order on base only (τ −0.66), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "search" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "search" fell with run order on PR only (τ −0.47), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +2% (+4 ms) (−2% … +4%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−18% … +11%) | 29.2% |
| ✅ | long-page | Main-thread CPU | −1% (−9 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | −3% (−14 ms) (−19% … +12%) | 27.8% |
| ✅ | long-page | Requests in all | 216, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 150–158 → 153–160, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +2% (+11 ms) (+1% … +5%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +5% (+12 ms) (+1% … +10%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | +1% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 85–88, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (−1 ms) (−5% … +3%) | 10.0% |
| ✅ | search | TTFB | +7% (±0 ms) (−12% … +39%) | 54.7% |
| ✅ | search | Main-thread CPU | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | search | Server CPU | −7% (−13 ms) (−30% … +42%) | 55.1% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–98 → 91–98, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `20d83980af7df8aeeb2e5b3a14a264b19360d2fa` at merge base `20d8398`; PR: `dc9c8f3e320eac2951d913cf3eea217e32bc6a0f` at `dc9c8f3`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 20 s · raw samples: `result.json in the pairrun-results artifact`
</details>
