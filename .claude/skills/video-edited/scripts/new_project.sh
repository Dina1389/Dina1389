#!/usr/bin/env bash
# Scaffold a new bqalam-dina video project from the template.
# usage: bash new_project.sh <target_dir>
set -euo pipefail
SKILL="$(cd "$(dirname "$0")/.." && pwd)"
DST="${1:?usage: new_project.sh <target_dir>}"
[ -e "$DST/index.html" ] && { echo "refusing: $DST/index.html exists"; exit 1; }
mkdir -p "$DST"
cp -r "$SKILL/assets/template/." "$DST/"
mkdir -p "$DST/output" "$DST/audio"
printf 'build/\n*.log\n' > "$DST/.gitignore"
python3 "$SKILL/scripts/build_icons.py" "$DST" || true
echo "project ready: $DST  (open $DST/index.html?t=3 to preview)"
