<!-- pairrun -->
## pairrun · ⛔ the PR's app failed to seed its database

**The PR's app failed to seed its database**, so nothing was measured. Base (`419ef4e1192f3bb1cfc2965f45e4f9c2be9e6b14`) did fine, so it's the PR.

> "node perf/seed.mjs" failed: it exited with code 1

The app's last log lines are in the run log. They never go into comments: they can hold secrets.

<details><summary>How this was measured</summary>

Base: `419ef4e1192f3bb1cfc2965f45e4f9c2be9e6b14` at merge base `419ef4e`; PR: `d8cca41906e2b3444cd1651bb50c72f5e641ed45` at `d8cca41`. Started with plain commands; the side not being measured was paused.
Took 7 min 16 s · raw samples: `result.json in the pairrun-results artifact`
</details>
