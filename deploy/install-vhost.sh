#!/usr/bin/env bash
# Run on the VPS with sudo. Installs the live vhost, keeps a backup, rolls back if nginx rejects it.
set -euo pipefail
SRC="$(dirname "$0")/martinienfokoue.me.tls.conf"
DST=/etc/nginx/sites-available/martinienfokoue.me
BAK="$DST.bak.$(date +%Y%m%d%H%M%S)"
cp "$DST" "$BAK"
cp "$SRC" "$DST"
if nginx -t; then
  systemctl reload nginx
  echo "OK — sauvegarde : $BAK"
else
  cp "$BAK" "$DST"
  echo "Config refusée par nginx : ancienne version remise." >&2
  exit 1
fi
