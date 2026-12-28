#!/bin/sh
set -eu
url=${1:-http://127.0.0.1:8080}
i=0
until curl -fsS "$url/" >/dev/null 2>&1; do
  i=$((i + 1))
  [ "$i" -lt 30 ] || { echo "Container failed to start" >&2; exit 1; }
  sleep 1
done
html=$(curl -fsS "$url/")
printf '%s' "$html" | grep -q '<html'
assets=$(printf '%s' "$html" | grep -oE 'src="[^"]+\.js"' | cut -d '"' -f 2)
[ -n "$assets" ]
printf '%s\n' "$assets" | while IFS= read -r asset; do
  case "$asset" in http*|//*) continue ;; esac
  curl -fsS "$url/${asset#/}" >/dev/null
done
