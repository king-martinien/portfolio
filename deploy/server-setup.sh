#!/usr/bin/env bash
# One-time setup on the VPS, run with sudo: vhost, site folder, HTTPS.
# Usage (from your Mac): ssh -t martinien 'sudo bash ~/portfolio-setup/server-setup.sh'
set -euo pipefail

DOMAIN=martinienfokoue.me
SITE=/var/www/$DOMAIN
DEPLOY_USER=${SUDO_USER:-administrator}
HERE=$(dirname "$0")
IP=83.147.39.63

mkdir -p "$SITE/releases"
chown -R "$DEPLOY_USER:$DEPLOY_USER" "$SITE"

install -m 644 "$HERE/$DOMAIN.conf" "/etc/nginx/sites-available/$DOMAIN"
ln -sfn "/etc/nginx/sites-available/$DOMAIN" "/etc/nginx/sites-enabled/$DOMAIN"
nginx -t
systemctl reload nginx
echo "nginx: vhost $DOMAIN actif"

for host in $DOMAIN www.$DOMAIN; do
  if ! getent ahostsv4 "$host" | awk '{print $1}' | grep -qx "$IP"; then
    echo "STOP: $host ne pointe pas encore vers $IP (DNS Namecheap). Relance ce script une fois le DNS à jour." >&2
    exit 2
  fi
done

certbot --nginx -d "$DOMAIN" -d "www.$DOMAIN" --redirect --non-interactive --agree-tos --keep-until-expiring
echo "HTTPS actif sur https://$DOMAIN"
