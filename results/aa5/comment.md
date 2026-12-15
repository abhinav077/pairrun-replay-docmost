<!-- pairrun -->
## pairrun · ⛔ the PR's app failed to seed its database

**The PR's app failed to seed its database**, so nothing was measured. Base (`51c19c0537502bfbc13af37546fa703d700409dc`) did fine, so it's the PR.

> "node perf/seed.mjs" failed: it exited with code 1

The app's last log lines are in the run log. They never go into comments: they can hold secrets.

<details><summary>How this was measured</summary>

Base: `51c19c0537502bfbc13af37546fa703d700409dc` at merge base `51c19c0`; PR: `51c19c0537502bfbc13af37546fa703d700409dc` at `51c19c0`. Started with plain commands; the side not being measured was paused.
Took 6 min 30 s · raw samples: `result.json in the pairrun-results artifact`
</details>
