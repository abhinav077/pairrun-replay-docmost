<!-- pairrun -->
## pairrun · ⚠️ 65 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 31× | 34× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/api-error-BsUwaQNq.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/dist-DBAERBPz.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/dist-DBAERBPz.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/entitlement-atom-BAZSjUaF.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index-DuOZiOie.css` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/index-DuOZiOie.css` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/local-page-data-THdghLdT.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/use-clipboard-DlYtZwjL.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/use-clipboard-DlYtZwjL.js` | Not compressed |

…and 127 more in the raw results.

ℹ️ LCP in "search" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| 🟢 | long-page | LCP | −7% (−42 ms) (−9% … −5%) | 5.0% |
| ✅ | long-page | CLS | +0.003 (+0.003 … +0.003) | 0.020 |
| 🟢 | long-page | FCP | −52% (−319 ms) (−54% … −51%) | 10.0% |
| ✅ | long-page | TTFB | +2% (±0 ms) (−5% … +8%) | 10.0% |
| ✅ | long-page | Main-thread CPU | +1% (+19 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | Requests in all | 206 → 209 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 152–158 → 148–158, varies between runs | +5 queries or +20% in a step, in every run |
| 🟢 | page-tree | LCP | −8% (−49 ms) (−9% … −6%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| 🟢 | page-tree | FCP | −54% (−331 ms) (−55% … −52%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−11% … +10%) | 18.4% |
| 🟢 | page-tree | Main-thread CPU | −29% (−250 ms) (−30% … −26%) | 5.0% |
| 🟢 | page-tree | Server CPU | −50% (−181 ms) (−62% … −29%) | 51.9% |
| ✅ | page-tree | Requests in all | 179–265 → 71, varies between runs | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 82–87, varies between runs | +5 queries or +20% in a step, in every run |
| 🟢 | search | LCP | −17% (−122 ms) (−19% … −14%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| 🟢 | search | FCP | −54% (−333 ms) (−55% … −52%) | 10.0% |
| ✅ | search | TTFB | −16% (±0 ms) (−32% … +2%) | 30.8% |
| ✅ | search | Main-thread CPU | −3% (−19 ms) (−4% … −2%) | 5.0% |
| ✅ | search | Server CPU | −6% (−7 ms) (−32% … +6%) | 34.1% |
| ✅ | search | Requests in all | 70 → 72 (see the table above) | any change in every run |
| ✅ | search | Queries in all | 88–92 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/heading/heading.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `64956332513a40c3e7af9aacb3075c889a63bfd0` at merge base `6495633`; PR: `08a2c7a28714413e3ff1c7f94bf981870938a31a` at `08a2c7a`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 138 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 11 s · raw samples: `result.json in the pairrun-results artifact`
</details>
