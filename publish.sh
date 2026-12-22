#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
test -d .git || { echo 'Extract the complete archive including .git'; exit 1; }
if [[ $# != 1 || ! "$1" =~ ^https://github.com/[a-zA-Z0-9_-]+/[a-zA-Z0-9._-]+$ ]]; then
 echo 'Usage: bash publish.sh https://github.com/USERNAME/B14-A7-Bazar-Dor.git'
 exit 1
fi
if [[ -n "$(git status --porcelain)" ]]; then
 echo 'Review and commit local edits before publishing.'; exit 1
fi
if git remote get-url origin >/dev/null 2>&1; then
 [[ "$(git remote get-url origin)" == "$1" ]] || { echo 'Existing origin differs. Check git remote -v.'; exit 1; }
else
 git remote add origin "$1"
fi
git push -u origin main
