<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | page-tree | TTFB | 2 ms | 2 ms | +13% (±0 ms) (+3% … +26%) | Inconclusive |
| ❔ | search | Server CPU | 134 ms | 142 ms | +5% (+7 ms) (−1% … +35%) | Inconclusive |

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | −1% (−4 ms) (−2% … ±0%) | 10.0% |
| ✅ | long-page | TTFB | −5% (±0 ms) (−13% … +4%) | 14.9% |
| ✅ | long-page | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | +2% (+11 ms) (−19% … +5%) | 19.0% |
| ✅ | long-page | Requests in all | 205, unchanged (every run) | any change in every run |
| ✅ | long-page | Queries in all | 148–158 → 151–158, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | ±0% (−2 ms) (−1% … +2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | ±0% (±0 ms) (−2% … +6%) | 10.0% |
| ✅ | page-tree | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | page-tree | Server CPU | +6% (+8 ms) (−2% … +21%) | 32.4% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 82–87 → 83–87, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+8 ms) (±0% … +3%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +3% (+8 ms) (−1% … +6%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−43% … +30%) | 67.8% |
| ✅ | search | Main-thread CPU | +1% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 87–91 → 87–91, varies between runs | +5 queries or +20% in a step, in every run |

Changed files no flow loaded: `packages/editor-ext/src/lib/embed.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5ca24fbdfc8c1a0083106f6930a7a7b77cd13b7f` at merge base `5ca24fb`; PR: `bcc989aa666ccc47d64dc54457916c895a02a3ae` at `bcc989a`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 130 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 10 min 8 s · raw samples: `result.json in the pairrun-results artifact`
</details>
