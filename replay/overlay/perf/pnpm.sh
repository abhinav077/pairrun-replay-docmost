#!/usr/bin/env bash
# Runs the pnpm version named in package.json's packageManager field, so old
# and new commits each get the pnpm they were made with.
set -euo pipefail
version=$(node -p "(require('./package.json').packageManager || 'pnpm@10').replace(/^pnpm@/, '').split('+')[0]")
exec npx --yes "pnpm@$version" "$@"
