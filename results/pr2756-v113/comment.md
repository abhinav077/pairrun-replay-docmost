<!-- pairrun -->
## pairrun · ⚠️ 4 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 44× | 46× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 92× | 94× | `GET /assets/:hash.js` | More requests |
| ⚠️ | page-tree · open space | Requests | 44× | 46× | `GET /assets/:hash.js` | More requests |
| ⚠️ | search · open space | Requests | 44× | 46× | `GET /assets/:hash.js` | More requests |
| ❔ | page-tree | TTFB | 2 ms | 2 ms | +15% (±0 ms) (+2% … +30%) | Inconclusive |
| ℹ️ | long-page · open long page | Requests | 20× | 19× | `GET /assets/:hash.css` | Fewer requests |
| ℹ️ | page-tree · expand Guide 1 | Requests | 40× | 0× | `GET /assets/:hash.css` | Removed request |
| ℹ️ | page-tree · expand Guide 1 | Requests | 144× | 0× | `GET /assets/:hash.js` | Removed request |
| ℹ️ | page-tree · expand Guide 1 | Requests | 1× | 0× | `GET /assets/billing.:hash.js` | Removed request |
| ℹ️ | page-tree · expand Guide 1 | Requests | 1× | 0× | `GET /assets/code-block.:hash.js` | Removed request |

…and 10 more in the raw results.

ℹ️ TTFB in "long-page" fell with run order on base only (τ −0.53), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| 🟢 | long-page | LCP | −9% (−68 ms) (−11% … −8%) | 5.0% |
| ✅ | long-page | CLS | +0.003 (+0.003 … +0.003) | 0.020 |
| 🟢 | long-page | FCP | −48% (−347 ms) (−49% … −47%) | 10.0% |
| ✅ | long-page | TTFB | +13% (±0 ms) (+8% … +20%) | 33.5% |
| ✅ | long-page | Main-thread CPU | −1% (−25 ms) (−3% … ±0%) | 5.0% |
| ✅ | long-page | Server CPU | −2% (−12 ms) (−19% … +10%) | 24.6% |
| ✅ | long-page | Requests in all | 206 → 209 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 152–158 → 150–158, varies between runs | +5 queries or +20% in a step, in every run |
| 🟢 | page-tree | LCP | −7% (−50 ms) (−9% … −5%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| 🟢 | page-tree | FCP | −46% (−327 ms) (−47% … −44%) | 10.0% |
| 🟢 | page-tree | Main-thread CPU | −29% (−336 ms) (−30% … −28%) | 5.0% |
| 🟢 | page-tree | Server CPU | −56% (−226 ms) (−63% … −46%) | 34.1% |
| ✅ | page-tree | Requests in all | 265 → 71 (see the table above) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 82–87, varies between runs | +5 queries or +20% in a step, in every run |
| 🟢 | search | LCP | −19% (−162 ms) (−21% … −15%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| 🟢 | search | FCP | −48% (−342 ms) (−48% … −46%) | 10.0% |
| ✅ | search | TTFB | −3% (±0 ms) (−34% … +58%) | 87.2% |
| ✅ | search | Main-thread CPU | −3% (−27 ms) (−4% … −2%) | 5.0% |
| ✅ | search | Server CPU | ±0% (±0 ms) (−12% … +11%) | 20.9% |
| ✅ | search | Requests in all | 70 → 72 (see the table above) | any change in every run |
| ✅ | search | Queries in all | 87–93 → 88–91, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/heading/heading.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `64956332513a40c3e7af9aacb3075c889a63bfd0` at merge base `6495633`; PR: `08a2c7a28714413e3ff1c7f94bf981870938a31a` at `08a2c7a`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 136 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 12 min 15 s · raw samples: `result.json in the pairrun-results artifact`
</details>
