<!-- pairrun -->
## pairrun · ⚠️ 28 warnings · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-archived-notice-CYYAlHD_.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-archived-notice-CYYAlHD_.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-page-skeleton-DElvaX_U.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-home-page-skeleton-DElvaX_U.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 17× | 18× | `GET /assets/:hash.css` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/calendar-skeleton-DrmdANpR.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/calendar-skeleton-DrmdANpR.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/extensions-BfGjAajP.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/extensions-BfGjAajP.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/kanban-card-properties-BpBiqC-w.js` | New request |

…and 35 more in the raw results.

📍 **long-page · open long page** · More requests `GET /assets/:hash.css` → `apps/client/src/features/user/components/page-state-pref.tsx:17` *(in your diff)*

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | long-page | Main-thread CPU | −1% (−16 ms) (−3% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | +1% (+3 ms) (−3% … +5%) | 10.0% |
| ✅ | long-page | Requests in all | 214 → 215 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 154–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−6 ms) (−4% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−4 ms) (−6% … +2%) | 10.0% |
| ✅ | page-tree | TTFB | −3% (±0 ms) (−7% … +3%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | page-tree | Server CPU | +2% (+6 ms) (−2% … +4%) | 16.4% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+4 ms) (−1% … +5%) | 10.0% |
| ✅ | search | Main-thread CPU | +1% (+8 ms) (−1% … +3%) | 5.0% |
| ✅ | search | Server CPU | +2% (+2 ms) (−3% … +8%) | 16.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–94 → 91–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `e8ac4af0f79da3c231fc441c77359ceb891fed3f` at merge base `e8ac4af`; PR: `51eb37a87a68301d46d0f34c123b988598258870` at `51eb37a`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 150 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 55 s · raw samples: `result.json in the pairrun-results artifact`
</details>
