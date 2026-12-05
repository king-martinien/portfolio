#!/usr/bin/env bash
# Build locally and publish to the VPS: upload into releases/<id>, then switch `current` atomically.
set -euo pipefail
cd "$(dirname "$0")/.."

HOST=martinien
SITE=/var/www/martinienfokoue.me
ID=$(date -u +%Y%m%d%H%M%S)-$(git rev-parse --short HEAD)

npm run check:content || echo "⚠️  Contenu provisoire en ligne (TODO_CONTENU) — à remplacer."
npm test -- --watch=false
npm run test:scripts
npm run build

rsync -az --delete dist/portfolio/browser/ "$HOST:$SITE/releases/$ID/"
ssh "$HOST" "set -e; cd $SITE; ln -sfn releases/$ID current.tmp; mv -T current.tmp current; ls -1dt releases/* | tail -n +6 | xargs -r rm -rf"
echo "Publié : release $ID"
