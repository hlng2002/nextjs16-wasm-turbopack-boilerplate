#!/usr/bin/env bash
set -euo pipefail

# Build the Rust crate to WASM using wasm-pack.
# Output goes to nextjs-app/public/wasm/ so Next.js serves it as a static asset.

CRATE_DIR="$(cd "$(dirname "$0")/.." && pwd)"
OUT_DIR="$CRATE_DIR/nextjs-app/public/wasm"

mkdir -p "$OUT_DIR"

echo ">> Building Rust → WASM..."
wasm-pack build "$CRATE_DIR" \
  --target web \
  --out-dir "$OUT_DIR" \
  --out-name nextjs_wasm_demo

echo ">> WASM output at $OUT_DIR"
echo ">> Files:"
ls -lh "$OUT_DIR"
