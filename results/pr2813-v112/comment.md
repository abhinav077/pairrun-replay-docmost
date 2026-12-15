<!-- pairrun -->
## pairrun · ⚠️ 2 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 20× | 22× | `GET /assets/:hash.css` | More requests |
| ⚠️ | long-page · open long page | Requests | 94× | 97× | `GET /assets/:hash.js` | More requests |
| ❔ | page-tree | TTFB | 2 ms | 2 ms | +3% (±0 ms) (−6% … +21%) | Inconclusive |

📍 **long-page · open long page** · More requests `GET /assets/:hash.css` → `apps/client/src/ee/base/components/calendar/base-calendar.tsx:61` *(in your diff)*

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−5% … +4%) | 10.0% |
| ✅ | long-page | TTFB | −9% (±0 ms) (−25% … +7%) | 26.4% |
| ✅ | long-page | Main-thread CPU | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | −2% (−11 ms) (−18% … +8%) | 23.5% |
| ✅ | long-page | Requests in all | 210 → 215 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 151–158 → 150–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−4 ms) (−4% … ±0%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −2% (−6 ms) (−10% … +1%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | page-tree | Server CPU | −4% (−5 ms) (−21% … +13%) | 44.2% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−6 ms) (−3% … ±0%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −3% (−8 ms) (−6% … ±0%) | 10.0% |
| ✅ | search | TTFB | −14% (±0 ms) (−30% … +6%) | 44.5% |
| ✅ | search | Main-thread CPU | −1% (−5 ms) (−3% … +1%) | 5.0% |
| ✅ | search | Server CPU | −6% (−13 ms) (−35% … +23%) | 53.9% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–97 → 89–97, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `6ed591a3123d5ba201067d9e04bdda59e8c3c23e` at merge base `6ed591a`; PR: `9f80b3e686339c74cd45d8fea980924db20fd56d` at `9f80b3e`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 19 s · raw samples: `result.json in the pairrun-results artifact`
</details>
