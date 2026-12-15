<!-- pairrun -->
## pairrun · ⚠️ 44 warnings · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 3× | 4× | `GET /assets/:hash.css` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/announcement-query-IGhwmIIn.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/announcement-query-IGhwmIIn.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/features-BzxYywEx.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/home-tab-atom-BcnLEwwp.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/home-tab-atom-BcnLEwwp.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-archived-notice-CbpdVExN.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/space-archived-notice-CbpdVExN.js` | Not compressed |
| ⚠️ | long-page · open long page | Requests | 16× | 19× | `GET /assets/:hash.css` | More requests |
| ⚠️ | long-page · open long page | Requests | 62× | 67× | `GET /assets/:hash.js` | More requests |

…and 65 more in the raw results.

📍 **long-page · open space** · More requests `GET /assets/:hash.css` → `apps/client/src/ee/base/components/calendar/base-calendar.tsx:61` *(in your diff)*
📍 **long-page · open long page** · More requests `GET /assets/:hash.css` → `apps/client/src/ee/base/components/calendar/base-calendar.tsx:61` *(in your diff)*
📍 **page-tree · open space** · More requests `GET /assets/:hash.css` → `apps/client/src/ee/base/components/calendar/base-calendar.tsx:61` *(in your diff)*
📍 **search · open space** · More requests `GET /assets/:hash.css` → `apps/client/src/ee/base/components/calendar/base-calendar.tsx:61` *(in your diff)*

ℹ️ LCP in "search" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "search" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "search" fell with run order on PR only (τ −0.56), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+6 ms) (±0% … +3%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +3% (+8 ms) (±0% … +6%) | 10.0% |
| ✅ | long-page | Main-thread CPU | −1% (−8 ms) (−3% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | +10% (+45 ms) (−14% … +34%) | 37.0% |
| ✅ | long-page | Requests in all | 210 → 215 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 150–158 → 149–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +1% (+2 ms) (−4% … +4%) | 10.0% |
| ✅ | page-tree | TTFB | +3% (±0 ms) (−8% … +12%) | 25.2% |
| ✅ | page-tree | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | +16% (+21 ms) (−25% … +38%) | 48.8% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+4 ms) (−4% … +6%) | 10.0% |
| ✅ | search | TTFB | +6% (±0 ms) (−9% … +20%) | 24.0% |
| ✅ | search | Main-thread CPU | +1% (+5 ms) (−1% … +3%) | 5.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–97 → 88–98, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `6ed591a3123d5ba201067d9e04bdda59e8c3c23e` at merge base `6ed591a`; PR: `9f80b3e686339c74cd45d8fea980924db20fd56d` at `9f80b3e`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 42 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 19 s · raw samples: `result.json in the pairrun-results artifact`
</details>
