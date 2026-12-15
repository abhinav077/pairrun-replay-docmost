<!-- pairrun -->
## pairrun · ⚠️ 1 warning · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 91× | 92× | `GET /assets/:hash.js` | More requests |
| ❔ | search | Server CPU | 166 ms | 181 ms | +7% (+12 ms) (−2% … +26%) | Inconclusive |
| ℹ️ | long-page · open long page | Requests | 1× | 0× | `GET /assets/diagram-actions-menu-BWC_IHZX.js` | Removed request |

ℹ️ TTFB in "long-page" fell with run order on base only (τ −0.59), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "page-tree" fell with run order on base only (τ −0.51), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −2% (−8 ms) (−3% … −1%) | 10.0% |
| ✅ | long-page | TTFB | −4% (±0 ms) (−9% … +5%) | 11.0% |
| ✅ | long-page | Main-thread CPU | −1% (−18 ms) (−3% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | ±0% (+1 ms) (−3% … +5%) | 15.1% |
| ✅ | long-page | Requests in all | 214, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 157–162 → 155–161, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−7 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −2% (−9 ms) (−5% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | −1% (±0 ms) (−8% … +3%) | 19.7% |
| ✅ | page-tree | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | Server CPU | −2% (−5 ms) (−27% … +3%) | 29.8% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | ±0% (+2 ms) (−2% … +2%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−7% … +7%) | 11.5% |
| ✅ | search | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 89–94 → 92–95, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/transclusion/transclusion-source.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0e46d586e114b7bf7cf94d60365c82eb6f152b2a` at merge base `0e46d58`; PR: `bc4da97d9e08d58a8034ffd36cebd02955f0e8c4` at `bc4da97`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 135 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 29 s · raw samples: `result.json in the pairrun-results artifact`
</details>
