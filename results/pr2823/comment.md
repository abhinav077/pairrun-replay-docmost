<!-- pairrun -->
## pairrun · ⚠️ 36 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/announcement-query-jgDYWjdi.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/announcement-query-jgDYWjdi.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-archived-notice-DvPwx_HX.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-archived-notice-DvPwx_HX.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `POST /api/announcements/visible` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/announcement-query-jgDYWjdi.js` | New request |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/base-view-BNYxzl-9.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/base-view-BNYxzl-9.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/excalidraw-menu-DBCekW_A.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/excalidraw-menu-DBCekW_A.js` | Not compressed |

…and 44 more in the raw results.

ℹ️ LCP in "long-page" fell with run order on PR only (τ −0.84), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: FCP in "long-page" fell with run order on both sides (τ −0.50 base, −0.67 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ LCP in "page-tree" fell with run order on base only (τ −0.52), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "page-tree" fell with run order on base only (τ −0.53), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: TTFB in "page-tree" fell with run order on both sides (τ −0.66 base, −0.53 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−5% … +3%) | 10.0% |
| ✅ | long-page | TTFB | +5% (±0 ms) (−9% … +26%) | 30.0% |
| ✅ | long-page | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −4% (−17 ms) (−21% … +6%) | 24.6% |
| ✅ | long-page | Requests in all | 216, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 152–158 → 153–161, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +1% (+2 ms) (−3% … +4%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−7% … +5%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | −2% (−11 ms) (−5% … +3%) | 7.5% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–88 → 84–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−6 ms) (−3% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −2% (−6 ms) (−6% … +3%) | 10.0% |
| ✅ | search | TTFB | −7% (±0 ms) (−32% … +16%) | 49.0% |
| ✅ | search | Main-thread CPU | +1% (+5 ms) (−1% … +3%) | 5.0% |
| ✅ | search | Server CPU | −1% (−1 ms) (−30% … +42%) | 61.2% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 89–98 → 91–99, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `58aa46428d60c8637ef3e81b4cafa62c25f1f8be` at merge base `58aa464`; PR: `ddf24770866430ebe7dba148dff742ce4efb3eea` at `ddf2477`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 130 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 23 s · raw samples: `result.json in the pairrun-results artifact`
</details>
