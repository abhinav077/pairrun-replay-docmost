<!-- pairrun -->
## pairrun · ⚠️ 12 warnings · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 5× | 6× | `GET /assets/:hash.css` | More requests |
| ⚠️ | long-page · open space | Requests | 43× | 45× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/:hash.woff2` | New request |
| ⚠️ | long-page · open long page | Requests | 24× | 26× | `GET /assets/:hash.css` | More requests |
| ⚠️ | long-page · open long page | Requests | 93× | 96× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open long page | Requests | 0× | 1× | `GET /assets/:hash.woff2` | New request |
| ⚠️ | page-tree · open space | Requests | 5× | 6× | `GET /assets/:hash.css` | More requests |
| ⚠️ | page-tree · open space | Requests | 43× | 45× | `GET /assets/:hash.js` | More requests |
| ⚠️ | page-tree · open space | Requests | 0× | 1× | `GET /assets/:hash.woff2` | New request |
| ⚠️ | search · open space | Requests | 5× | 6× | `GET /assets/:hash.css` | More requests |

…and 3 more in the raw results.

📍 **long-page · open space** · More requests `GET /assets/:hash.css` → `apps/client/src/components/common/search-input.test.tsx:6` *(in your diff)*
📍 **long-page · open long page** · More requests `GET /assets/:hash.css` → `apps/client/src/components/common/search-input.test.tsx:6` *(in your diff)*
📍 **page-tree · open space** · More requests `GET /assets/:hash.css` → `apps/client/src/components/common/search-input.test.tsx:6` *(in your diff)*
📍 **search · open space** · More requests `GET /assets/:hash.css` → `apps/client/src/components/common/search-input.test.tsx:6` *(in your diff)*

ℹ️ TTFB in "page-tree" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+6 ms) (±0% … +3%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +3% (+8 ms) (+2% … +6%) | 10.0% |
| ✅ | long-page | TTFB | −2% (±0 ms) (−9% … +7%) | 12.5% |
| ✅ | long-page | Server CPU | −3% (−9 ms) (−7% … +5%) | 11.9% |
| ✅ | long-page | Requests in all | 215 → 225 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −1% (−6 ms) (−3% … +1%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −1% (−4 ms) (−5% … +3%) | 10.0% |
| ✅ | page-tree | TTFB | −9% (±0 ms) (−21% … +3%) | 18.7% |
| ✅ | page-tree | Main-thread CPU | +3% (+19 ms) (+2% … +5%) | 5.0% |
| ✅ | page-tree | Server CPU | +1% (+3 ms) (−4% … +7%) | 33.8% |
| ✅ | page-tree | Requests in all | 70 → 74 (see the table above) | any change in every run |
| ✅ | page-tree | Queries in all | 86–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+6 ms) (±0% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +2% (+6 ms) (±0% … +7%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−8% … +14%) | 16.0% |
| ✅ | search | Main-thread CPU | +3% (+14 ms) (+2% … +4%) | 5.0% |
| ✅ | search | Server CPU | +1% (+2 ms) (−13% … +10%) | 26.4% |
| ✅ | search | Requests in all | 71 → 75 (see the table above) | any change in every run |
| ✅ | search | Queries in all | 91–94 → 92–94, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/custom-code-block/custom-code-block.ts`, `packages/editor-ext/src/lib/details/details-content.ts`, `packages/editor-ext/src/lib/details/details-summary.ts`, `packages/editor-ext/src/lib/details/details.ts`, `packages/editor-ext/src/lib/details/details.utils.ts`, `packages/editor-ext/src/lib/trailing-node.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7afc4d4d01e370a0411afb9d76635288c3914b51` at merge base `7afc4d4`; PR: `73567f2bd6330cfc32a26fd4407710c03eda2f97` at `73567f2`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 40 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 19 s · raw samples: `result.json in the pairrun-results artifact`
</details>
