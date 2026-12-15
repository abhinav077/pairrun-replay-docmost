<!-- pairrun -->
## pairrun · ⚠️ 8 warnings · ❔ 5 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `POST /api/announcements/visible` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/user-query-CH_VMAHW.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `POST /api/announcements/visible` | New request |
| ⚠️ | long-page · open space | Errors | never | in 20 of 20 runs | `404 POST /api/announcements/visible` | New failed response |
| ⚠️ | page-tree · open space | Requests | 0× | 1× | `POST /api/announcements/visible` | New request |
| ⚠️ | page-tree · open space | Errors | never | in 20 of 20 runs | `404 POST /api/announcements/visible` | New failed response |
| ⚠️ | search · open space | Requests | 0× | 1× | `POST /api/announcements/visible` | New request |
| ⚠️ | search · open space | Errors | never | in 20 of 20 runs | `404 POST /api/announcements/visible` | New failed response |
| ❔ | long-page | TTFB | 2 ms | 2 ms | +4% (±0 ms) (−5% … +13%) | Inconclusive |
| ❔ | long-page | Server CPU | 560 ms | 598 ms | +8% (+43 ms) (−6% … +44%) | Inconclusive |

…and 7 more in the raw results.

ℹ️ LCP in "long-page" fell with run order on PR only (τ −0.50), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +2% (+8 ms) (+1% … +4%) | 10.0% |
| ✅ | long-page | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Requests in all | 216, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 154–160 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−6 ms) (−2% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | ±0% (−2 ms) (−3% … +3%) | 10.0% |
| ✅ | page-tree | TTFB | +1% (±0 ms) (−8% … +9%) | 12.4% |
| ✅ | page-tree | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–88 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +2% (+16 ms) (±0% … +4%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +5% (+18 ms) (+1% … +8%) | 10.0% |
| ✅ | search | Main-thread CPU | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–93 → 91–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `58aa46428d60c8637ef3e81b4cafa62c25f1f8be` at merge base `58aa464`; PR: `ddf24770866430ebe7dba148dff742ce4efb3eea` at `ddf2477`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 133 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 5 s · raw samples: `result.json in the pairrun-results artifact`
</details>
