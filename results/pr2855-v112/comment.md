<!-- pairrun -->
## pairrun · ⚠️ 1 warning · ❔ 1 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | long-page · open long page | Requests | 23× | 24× | `GET /assets/:hash.css` | More requests |
| ❔ | search | Server CPU | 98 ms | 110 ms | +4% (+4 ms) (±0% … +59%) | Inconclusive |

📍 **long-page · open long page** · More requests `GET /assets/:hash.css` → `apps/client/src/features/user/components/page-state-pref.tsx:17` *(in your diff)*

ℹ️ LCP in "page-tree" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: FCP in "page-tree" fell with run order on both sides (τ −0.52 base, −0.52 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ TTFB in "page-tree" fell with run order on base only (τ −0.50), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "long-page" wasn't checked: loop 2 loaded a whole new page (a page.goto to another address, a reload, or a link the app doesn't handle itself), which frees the memory being measured.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | long-page | LCP | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | long-page | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | long-page | FCP | +2% (+4 ms) (±0% … +4%) | 10.0% |
| ✅ | long-page | TTFB | ±0% (±0 ms) (−5% … +6%) | 10.0% |
| ✅ | long-page | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | long-page | Server CPU | −2% (−4 ms) (−4% … +1%) | 10.0% |
| ✅ | long-page | Requests in all | 214 → 215 (see the table above) | any change in every run |
| ✅ | long-page | Queries in all | 155–160 → 153–162, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | page-tree | LCP | −3% (−18 ms) (−5% … −2%) | 5.0% |
| ✅ | page-tree | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | page-tree | FCP | −6% (−17 ms) (−9% … −3%) | 10.0% |
| ✅ | page-tree | TTFB | ±0% (±0 ms) (−6% … +6%) | 10.6% |
| ✅ | page-tree | Main-thread CPU | −2% (−10 ms) (−4% … ±0%) | 5.0% |
| ✅ | page-tree | Server CPU | +1% (+2 ms) (−36% … +5%) | 30.8% |
| ✅ | page-tree | Requests in all | 70, unchanged (every run) | any change in every run |
| ✅ | page-tree | Queries in all | 85–89 → 85–89, varies between runs | +5 queries or +20% in a step, in every run |
| ✅ | search | LCP | +1% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | search | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | search | FCP | +1% (+2 ms) (−2% … +4%) | 10.0% |
| ✅ | search | TTFB | ±0% (±0 ms) (−7% … +8%) | 14.2% |
| ✅ | search | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | search | Requests in all | 71, unchanged (every run) | any change in every run |
| ✅ | search | Queries in all | 90–94 → 90–94, varies between runs | +5 queries or +20% in a step, in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `e8ac4af0f79da3c231fc441c77359ceb891fed3f` at merge base `e8ac4af`; PR: `51eb37a87a68301d46d0f34c123b988598258870` at `51eb37a`. Started with plain commands; the side not being measured was paused. Before each run the database was reset from its seeded copy (median 127 ms).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Database queries are counted per flow step from Postgres's statement log; a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
Took 9 min 6 s · raw samples: `result.json in the pairrun-results artifact`
</details>
