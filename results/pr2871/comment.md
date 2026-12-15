<!-- pairrun -->
## pairrun · ⚠️ 118 warnings · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/:hash.woff2` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconCheck-DgriwDtd.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconFiles-DpEVXFyD.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconTrash-hVkUmNwg.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/api-client-BsAd-LSj.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/api-client-BsAd-LSj.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/copy-button-BrWDnAGq.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/get-initials-color-CKAgMHSX.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index-DyHyUiCC.css` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/index-DyHyUiCC.css` | Not compressed |

…and 169 more in the raw results.

ℹ️ Environment drift: LCP in "long-page" fell with run order on both sides (τ −0.52 base, −0.60 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "long-page" fell with run order on both sides (τ −0.60 base, −0.76 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "long-page" fell with run order on both sides (τ −0.54 base, −0.62 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +3% (+12 ms) (+1% … +4%) | 10.0% |
| ✅ | long-page | TTFB | −2% (±0 ms) (−8% … +5%) | 10.0% |
| ✅ | long-page | Main-thread CPU | +2% (+33 ms) (+1% … +4%) | 5.0% |
| ✅ | long-page | Server CPU | +5% (+17 ms) (±0% … +15%) | 17.6% |
| ✅ | long-page | Requests in all | 215 → 225 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 155–162 → 154–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −2% (−14 ms) (−4% … ±0%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −3% (−12 ms) (−6% … +1%) | 10.0% |
| ✅ | page-tree | TTFB | +1% (±0 ms) (−9% … +8%) | 14.7% |
| ✅ | page-tree | Main-thread CPU | +3% (+26 ms) (+2% … +4%) | 5.0% |
| ✅ | page-tree | Server CPU | +3% (+9 ms) (−27% … +10%) | 34.0% |
| ✅ | page-tree | Requests in all | 70 → 74–153, varies between runs | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +2% (+14 ms) (+1% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +4% (+15 ms) (+3% … +6%) | 10.0% |
| ✅ | search | Main-thread CPU | +2% (+19 ms) (+2% … +3%) | 5.0% |
| ✅ | search | Requests in all | 71 → 75 (see the table above) | any change in every run |
| ✅ | search | Queries in all | 90–95 → 90–94, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/custom-code-block/custom-code-block.ts`, `packages/editor-ext/src/lib/details/details-content.ts`, `packages/editor-ext/src/lib/details/details-summary.ts`, `packages/editor-ext/src/lib/details/details.ts`, `packages/editor-ext/src/lib/details/details.utils.ts`, `packages/editor-ext/src/lib/trailing-node.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7afc4d4d01e370a0411afb9d76635288c3914b51` at merge base `7afc4d4`; PR: `73567f2bd6330cfc32a26fd4407710c03eda2f97` at `73567f2`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 120 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 11 min 12 s · raw samples: `result.json in the pairrun-results artifact`
</details>
