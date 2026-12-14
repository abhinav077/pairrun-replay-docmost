#!/usr/bin/env bash
# Starts docmost for pairrun on $PORT. pairrun publishes only the database's
# port from docker-compose.pairrun-db.yml, so this finds the side's own Redis
# container (same Compose project as the database) and uses its address on the
# Compose network, which the host can reach on Linux.
set -euo pipefail
cd "$(dirname "$0")/.."

db_port=$(node -e 'console.log(new URL(process.env.DATABASE_URL).port)')
db=$(docker ps --format '{{.ID}} {{.Ports}}' | grep -E ":${db_port}->" | awk '{print $1}' | head -1)
[ -n "$db" ] || { echo "start.sh: no container publishes port $db_port" >&2; exit 1; }
project=$(docker inspect -f '{{index .Config.Labels "com.docker.compose.project"}}' "$db")
redis=$(docker ps -q --filter "label=com.docker.compose.project=$project" --filter "label=com.docker.compose.service=redis" | head -1)
[ -n "$redis" ] || { echo "start.sh: no redis container in $project" >&2; exit 1; }
redis_ip=$(docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}} {{end}}' "$redis" | awk '{print $1}')
echo "start.sh: project $project, Redis at $redis_ip" >&2

# perf/seed.mjs reads the port from here (pairrun doesn't give the seed $PORT).
echo "$PORT" > .pairrun-port

export APP_URL="http://localhost:$PORT"
export APP_SECRET=pairrun-replay-test-only-secret-0123456789abcdef
export REDIS_URL="redis://$redis_ip:6379"
export STORAGE_DRIVER=local
export DISABLE_TELEMETRY=true
export NODE_ENV=production
# pairrun drops and recreates the database between runs (WITH FORCE) while the
# app is frozen. postgres.js can hang on a pooled connection that was killed
# that way, so idle connections are closed after half a second (postgres.js
# reads PGIDLE_TIMEOUT): by the time pairrun freezes the app after a run, the
# pool is empty and the next run opens fresh connections.
export PGIDLE_TIMEOUT=0.5
export LOG_HTTP=true
export NODE_OPTIONS="--require $PWD/perf/log-errors.cjs"
cd apps/server
exec node dist/main
