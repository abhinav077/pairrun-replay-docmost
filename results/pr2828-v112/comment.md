<!-- pairrun -->
## pairrun · ⛔ the PR's app failed to seed its database

**The PR's app failed to seed its database**, so nothing was measured. Base (`e809c47111acd5d7be32a36c8a238e7c677433e1`) did fine, so it's the PR.

> "node perf/seed.mjs" failed: it exited with code 1

The app's last log lines are in the run log. They never go into comments: they can hold secrets.

<details><summary>How this was measured</summary>

Base: `e809c47111acd5d7be32a36c8a238e7c677433e1` at merge base `e809c47`; PR: `7841e0b449a9cc01619131663a4960a51094e16b` at `7841e0b`. Started with plain commands; the side not being measured was paused.
Took 7 min 47 s · raw samples: `result.json in the pairrun-results artifact`
</details>
