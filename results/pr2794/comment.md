<!-- pairrun -->
## pairrun · ⚠️ 76 warnings · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page | Server CPU | 344 ms | 463 ms | +29% (+99 ms) (+8% … +43%) | Slower |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconFiles-CaUFgZIQ.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/IconInfoCircle-BpWJEWfR.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/announcement-query-DfxostDn.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/announcement-query-DfxostDn.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/api-client-DyzndULb.js` | New request |
| ⚠️ | long-page · open space | Compression | not requested | not compressed | `GET /assets/api-client-DyzndULb.js` | Not compressed |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/api-error-qUpam_mS.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/axios-DDRihcEE.js` | New request |
| ⚠️ | long-page · open space | Requests | 0× | 1× | `GET /assets/index-CmAaqHwc.js` | New request |

…and 101 more in the raw results.

ℹ️ FCP in "long-page" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "long-page" fell with run order on PR only (τ −0.53), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "search" fell with run order on PR only (τ −0.49), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "search" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−6% … +6%) | 10.0% |
| ✅ | long-page | Main-thread CPU | +1% (+17 ms) (±0% … +3%) | 5.0% |
| ✅ | long-page | Requests in all | 210, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 146–158 → 148–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −2% (−11 ms) (−4% … ±0%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −3% (−10 ms) (−8% … +1%) | 10.0% |
| ✅ | page-tree | TTFB | −8% (±0 ms) (−18% … ±0%) | 20.7% |
| ✅ | page-tree | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | −1% (−2 ms) (−32% … +10%) | 42.9% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 83–87 → 82–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +2% (+6 ms) (−1% … +5%) | 10.0% |
| ✅ | search | TTFB | +8% (±0 ms) (−15% … +48%) | 57.4% |
| ✅ | search | Main-thread CPU | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | search | Server CPU | +5% (+7 ms) (−1% … +12%) | 19.8% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 88–91 → 88–93, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/index.ts`, `packages/editor-ext/src/lib/integration-link/integration-link.ts`, `packages/editor-ext/src/lib/link-preview/index.ts`, `packages/editor-ext/src/lib/link-preview/link-card.ts`, `packages/editor-ext/src/lib/link-preview/link-mention.ts`, `packages/editor-ext/src/lib/link-preview/link-preview.ts`, `packages/editor-ext/src/lib/prosemirror-docx/schema.ts`, `packages/editor-ext/src/lib/utils.ts`
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- long-page · open space: base `diagnostics/long-page-base-126.step-1.png`, PR `diagnostics/long-page-pr-127.step-1.png`
- long-page · open long page: base `diagnostics/long-page-base-126.step-2.png`, PR `diagnostics/long-page-pr-127.step-2.png`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a1584e4e143fb8fcb6043c4acb47d2ac9fb0def8` at merge base `a1584e4`; PR: `7690e4b551fcff116ef32eb268366a38821e422a` at `7690e4b`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 146 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 37 s · raw samples: `result.json in the pairrun-results artifact`
</details>
