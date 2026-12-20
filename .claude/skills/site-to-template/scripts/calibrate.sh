#!/usr/bin/env bash
# Runs the gate self-test (unrecorded) over every package in template-inbox/, one at a time, and keeps each result as JSON.
#   bash calibrate.sh <repo>/template-inbox <out dir>
# Summarise with: node calibrate-summary.mjs <out dir>
set -u
inbox=$1; out=$2; mkdir -p "$out"
here=$(cd "$(dirname "$0")" && pwd)
for d in "$inbox"/*/; do
  name=$(basename "$d"); [[ $name == _* ]] && continue
  [[ -f $out/$name.json ]] && continue
  timeout 300 systemd-run --user --scope -q -p MemoryMax=900M -p MemorySwapMax=256M -p CPUWeight=30 \
    node "$here/gate.mjs" selftest "$d" --json "$out/$name.json" > "$out/$name.log" 2>&1
  echo "$name exit=$?"
done
