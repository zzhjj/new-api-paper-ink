#!/bin/sh
# Run from any directory in a fresh checkout. No live relay credentials required.
set -eu
cd "$(dirname "$0")/../.."
root=$(pwd)
cd web
bun install --frozen-lockfile
bun check -b
bun run build
bun run test -- src/features/channels/lib/__tests__/response-time.test.ts src/features/keys src/features/playground/image-studio src/components/layout
cd "$root"
go test ./model ./controller
