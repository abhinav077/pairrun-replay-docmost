<!-- pairrun -->
## pairrun · ⚠️ 3 warnings · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 91× | 92× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/template.utils-CvuvKnle.js` | New request |
| ⚠️ | long-page · open long page | Compression | not requested | not compressed | `GET /assets/template.utils-CvuvKnle.js` | Not compressed |
| ❔ | page-tree | Server CPU | 136 ms | 145 ms | +5% (+6 ms) (−6% … +57%) | Inconclusive |
| ❔ | search | TTFB | 2 ms | 2 ms | +15% (±0 ms) (−15% … +74%) | Inconclusive |
| ℹ️ | long-page · open long page | Requests | 1× | 0× | `GET /assets/template.:hash.js` | Removed request |

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | long-page | TTFB | −6% (±0 ms) (−15% … +2%) | 21.9% |
| ✅ | long-page | Main-thread CPU | +1% (+12 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −2% (−7 ms) (−19% … +22%) | 26.8% |
| ✅ | long-page | Requests in all | 205 → 206 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 149–158 → 151–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +1% (+2 ms) (−2% … +5%) | 10.0% |
| ✅ | page-tree | TTFB | −5% (±0 ms) (−17% … +9%) | 36.7% |
| ✅ | page-tree | Main-thread CPU | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +3% (+8 ms) (+1% … +5%) | 10.0% |
| ✅ | search | Main-thread CPU | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | search | Server CPU | +4% (+6 ms) (−2% … +14%) | 19.6% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–92 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/subpages/subpages.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1d6149ffc565c890858f65182de3db730da3bbed` at merge base `1d6149f`; PR: `974a73dd8f0a67271f4246426eccad7e3113d5cc` at `974a73d`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 141 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 11 s · raw samples: `result.json in the pairrun-results artifact`
</details>
