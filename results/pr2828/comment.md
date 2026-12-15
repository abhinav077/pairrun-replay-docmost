<!-- pairrun -->
## pairrun · ⚠️ 90 warnings · ❔ 5 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open space | Requests | 26× | 28× | `GET /assets/:hash.js` | More requests |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconAlertTriangle-BjJWmdyJ.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconFiles-BxgXwbUE.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconInfoCircle-DZqehUuV.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/announcement-query-BMDdbyZP.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/announcement-query-BMDdbyZP.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/api-error-BwV-dIpj.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/auth-service-dzjgLVvS.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/axios-DxtMyAxz.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/space-home-DkMlTYux.js` | New request |

…and 156 more in the raw results.

📍 **long-page · open long page** · More requests `GET /assets/:hash.css` → `apps/client/src/features/editor/components/common/diagram-history-modal.tsx:30` *(in your diff)*

ℹ️ 2 pairs left out: the CPU speed check just before them was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ TTFB in "page-tree" fell with run order on base only (τ −0.55), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | +1% (+6 ms) (−1% … +3%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +3% (+8 ms) (−2% … +9%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−10% … +11%) | 31.7% |
| ✅ | long-page | Main-thread CPU | −1% (−7 ms) (−3% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | −14% (−61 ms) (−26% … +6%) | 31.2% |
| ✅ | long-page | Requests in all | 216 → 214 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 153–160, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 84–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (−2% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +2% (+4 ms) (−3% … +7%) | 10.0% |
| ✅ | search | TTFB | −1% (±0 ms) (−29% … +19%) | 63.3% |
| ✅ | search | Main-thread CPU | +1% (+7 ms) (−2% … +4%) | 5.0% |
| ✅ | search | Server CPU | ±0% (±0 ms) (−14% … +19%) | 29.2% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 91–99 → 92–99, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/drawio.ts`, `packages/editor-ext/src/lib/excalidraw.ts`, `packages/editor-ext/src/lib/media-utils.ts`, `packages/editor-ext/src/lib/tabs/tabs.ts`, `packages/editor-ext/src/lib/tabs/tabs.utils.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `e809c47111acd5d7be32a36c8a238e7c677433e1` at merge base `e809c47`; PR: `7841e0b449a9cc01619131663a4960a51094e16b` at `7841e0b`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 132 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 38 s · raw samples: `result.json in the pairrun-results artifact`
</details>
