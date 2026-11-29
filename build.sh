#!/bin/bash
# Build mk48.mbt for the browser: MoonBit -> JavaScript (ES module).
# Every step is a gate; the script stops at the first failure.
set -euo pipefail

cd "$(dirname "$0")"

echo "==> moon check"
moon check

echo "==> moon test"
moon test

echo "==> moon build --target js --release"
moon build --target js --release

BUNDLE="_build/js/release/build/web/web.js"
if [ -f "$BUNDLE" ]; then
  echo "==> install bundle"
  mkdir -p web/static/pkg
  cp "$BUNDLE" web/static/pkg/mk48.js
  ls -la web/static/pkg/mk48.js
else
  echo "note: no browser bundle yet (web package pending; sim builds as bridge/cmd)"
fi

echo "build ok"
