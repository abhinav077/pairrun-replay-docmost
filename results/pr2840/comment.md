<!-- pairrun -->
## pairrun · ⛔ the PR's app failed to seed its database

**The PR's app failed to seed its database**, so nothing was measured. Base (`c326620ff839ad7987c29cd6fbcea887c7e3553b`) did fine, so it's the PR.

> "node perf/seed.mjs" failed: it exited with code 1

The app's last log lines are in the run log. They never go into comments: they can hold secrets.

<details><summary>How this was measured</summary>

Base: `c326620ff839ad7987c29cd6fbcea887c7e3553b` at merge base `c326620`; PR: `7142ae69047c394e2de060de0521f8741c027407` at `7142ae6`. Started with plain commands; the side not being measured was paused.
Took 7 min 25 s · raw samples: `result.json in the pairrun-results artifact`
</details>
