<!-- pairrun -->
## pairrun · ⚠️ 2 warnings · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 22× | 23× | `GET /assets/:hash.css` | More requests |
| ⚠️ | long-page · open long page | Compression | compressed | not compressed | `GET /assets/toolbar-menu.:hash.js` | Not compressed |
| ❔ | long-page | TTFB | 2 ms | 2 ms | +17% (±0 ms) (±0% … +37%) | Inconclusive |
| ❔ | page-tree | Server CPU | 133 ms | 152 ms | +7% (+9 ms) (−8% … +55%) | Inconclusive |
| ℹ️ | long-page · open long page | Requests | 96× | 93× | `GET /assets/:hash.js` | Fewer requests |

📍 **long-page · open long page** · More requests `GET /assets/:hash.css` → `apps/client/src/features/editor/components/common/diagram-history-modal.tsx:30` *(in your diff)*

ℹ️ TTFB in "long-page" fell with run order on PR only (τ −0.49), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | ±0% (±0 ms) (−2% … +4%) | 10.0% |
| ✅ | long-page | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −3% (−14 ms) (−25% … +19%) | 34.5% |
| ✅ | long-page | Requests in all | 216 → 214 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | +1% (+8 ms) (−1% … +4%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | +3% (+8 ms) (−1% … +8%) | 10.0% |
| ✅ | page-tree | TTFB | +2% (±0 ms) (−9% … +16%) | 20.4% |
| ✅ | page-tree | Main-thread CPU | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +2% (+13 ms) (±0% … +5%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +4% (+12 ms) (−1% … +9%) | 10.0% |
| ✅ | search | TTFB | +1% (±0 ms) (−31% … +16%) | 57.7% |
| ✅ | search | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | −7% (−15 ms) (−33% … +48%) | 66.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–99 → 92–99, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/drawio.ts`, `packages/editor-ext/src/lib/excalidraw.ts`, `packages/editor-ext/src/lib/media-utils.ts`, `packages/editor-ext/src/lib/tabs/tabs.ts`, `packages/editor-ext/src/lib/tabs/tabs.utils.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `e809c47111acd5d7be32a36c8a238e7c677433e1` at merge base `e809c47`; PR: `7841e0b449a9cc01619131663a4960a51094e16b` at `7841e0b`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 22 s · raw samples: `result.json in the pairrun-results artifact`
</details>
