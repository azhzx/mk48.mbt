#!/bin/bash
# Build script for mk48.mbt WASM project

set -e

echo "Building mk48.mbt..."
cd /Users/Admin/Desktop/mk48.mbt

echo "Step 1: Check code..."
moon check

echo "Step 2: Build WASM..."
moon build --target wasm

echo "Step 3: Copy WASM to web directory..."
mkdir -p web/static/wasm
cp target/wasm/release/build/*.wasm web/static/wasm/ 2>/dev/null || true

echo ""
echo "✅ Build complete!"
echo ""
echo "Next steps:"
echo "1. Open web/static/index.html in a browser"
echo "2. Or serve with: python3 -m http.server 8080 --directory web/static"
echo ""
