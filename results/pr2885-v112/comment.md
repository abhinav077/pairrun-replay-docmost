<!-- pairrun -->
## pairrun · ⚠️ 1 warning · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 96× | 99× | `GET /assets/:hash.js` | More requests |
| ❔ | page-tree | LCP | 548 ms | 576 ms | +3% (+17 ms) (+1% … +5%) | Inconclusive |
| ❔ | page-tree | FCP | 270 ms | 294 ms | +7% (+18 ms) (+1% … +13%) | Inconclusive |

ℹ️ LCP in "long-page" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: FCP in "long-page" fell with run order on both sides (τ −0.65 base, −0.53 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ TTFB in "long-page" fell with run order on base only (τ −0.56), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "page-tree" fell with run order on PR only (τ −0.55), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +2% (+6 ms) (+1% … +5%) | 10.0% |
| ✅ | long-page | TTFB | −3% (±0 ms) (−13% … +6%) | 16.5% |
| ✅ | long-page | Main-thread CPU | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | long-page | Server CPU | +2% (+6 ms) (±0% … +5%) | 10.0% |
| ✅ | long-page | Requests in all | 225 → 228 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 156–162 → 156–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | TTFB | +3% (±0 ms) (−12% … +19%) | 24.4% |
| ✅ | page-tree | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | page-tree | Server CPU | −1% (−2 ms) (−5% … +6%) | 26.3% |
| ✅ | page-tree | Requests in all | 74, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 87–89 → 86–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | −1% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−6% … +6%) | 18.4% |
| ✅ | search | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Server CPU | −3% (−4 ms) (−12% … +3%) | 30.5% |
| ✅ | search | Requests in all | 75, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 92–94 → 91–95, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/index.ts`, `packages/editor-ext/src/lib/cloud-storage/cloud-file.ts`, `packages/editor-ext/src/lib/cloud-storage/cloud-folder.ts`, `packages/editor-ext/src/lib/cloud-storage/cloud-storage.ts`, `packages/editor-ext/src/lib/cloud-storage/index.ts`, `packages/editor-ext/src/lib/folder-view.ts`, `packages/editor-ext/src/lib/integration-link/integration-link-patterns.ts`, `packages/editor-ext/src/lib/microsoft/microsoft-folder.ts`, `packages/editor-ext/src/lib/prosemirror-docx/schema.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7173ad02ad254accdb456481884ad97451410da3` at merge base `7173ad0`; PR: `5fa0241664fcd0b7fd017506915831af6c955e9d` at `5fa0241`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 41 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 22 s · raw samples: `result.json in the pairrun-results artifact`
</details>
