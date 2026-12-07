#!/usr/bin/env bash
# Sets up mqstudio.co on the Glance3D VPS (Ubuntu 24.04, nginx and certbot already there).
#   sudo bash deploy/setup-server.sh
# Safe to run again. Run it once before the DNS change, and once after it to get the https certificate.
# Only adds files named mqstudio*; Glance3D and Nodestrux are not changed.
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
DEPLOY_USER=mqstudio-deploy
WEB=/var/www/mqstudio
ENV_FILE=/etc/mqstudio/contact.env
GLANCE_ENV=/etc/glance3d/prod.env
KEY=/root/mqstudio-deploy-key

[ "$(id -u)" -eq 0 ] || { echo "Run with sudo."; exit 1; }
step() { echo; echo "==> $*"; }

step "Deploy user (may only write $WEB, so the GitHub key cannot reach anything else)"
command -v rrsync >/dev/null || { echo "rrsync is missing: sudo apt install rsync"; exit 1; }
id "$DEPLOY_USER" >/dev/null 2>&1 || useradd --create-home --shell /bin/sh --password '*' "$DEPLOY_USER"
install -d -o "$DEPLOY_USER" -g "$DEPLOY_USER" -m 755 "$WEB"
[ -f "$KEY" ] || ssh-keygen -q -t ed25519 -N "" -C github-mqstudio -f "$KEY"
install -d -m 755 "/home/$DEPLOY_USER/.ssh"
echo "command=\"$(command -v rrsync) -wo $WEB\",restrict $(cat "$KEY.pub")" > "/home/$DEPLOY_USER/.ssh/authorized_keys"
chmod 644 "/home/$DEPLOY_USER/.ssh/authorized_keys"

step "Contact form settings"
install -d -m 700 /etc/mqstudio
if [ ! -f "$ENV_FILE" ]; then
  # Same Microsoft 365 app as Glance3D: only these three values are copied.
  get() { { grep -E "^$1=" "$GLANCE_ENV" || true; } | tail -1 | cut -d= -f2-; }
  ( umask 077
    cat > "$ENV_FILE" <<ENV
# After a change: sudo systemctl restart mqstudio-contact
MAIL_FROM=office@glance3d.org
MAIL_TO=office@glance3d.org
MS_TENANT_ID=$(get Email__Smtp__TenantId)
MS_CLIENT_ID=$(get Email__Smtp__ClientId)
MS_CLIENT_SECRET=$(get Email__Smtp__ClientSecret)
RECAPTCHA_SECRET=
ENV
  )
fi

step "Contact form service"
install -D -m 644 "$HERE/contact.py" /opt/mqstudio/contact.py
install -m 644 "$HERE/mqstudio-contact.service" /etc/systemd/system/mqstudio-contact.service
systemctl daemon-reload
systemctl enable mqstudio-contact >/dev/null 2>&1
systemctl restart mqstudio-contact

SITE=/etc/nginx/sites-available/mqstudio.co.conf
CERT=/etc/letsencrypt/live/mqstudio.co/fullchain.pem
use_site() {
  install -m 644 "$HERE/$1" "$SITE"
  ln -sfn "$SITE" /etc/nginx/sites-enabled/mqstudio.co.conf
  if ! nginx -t; then
    # Never leave a broken config behind: it would also take the other sites down at the next nginx restart.
    rm -f /etc/nginx/sites-enabled/mqstudio.co.conf
    echo "nginx config error: the mqstudio.co site was switched off."; exit 1
  fi
  systemctl reload nginx
}

step "nginx"
install -d -m 755 /var/www/letsencrypt
install -m 644 "$HERE/nginx-site.inc" /etc/nginx/snippets/mqstudio.conf
[ -f "$CERT" ] || use_site nginx-http.conf

SERVER_IP=46.252.194.54
points_here() { [ "$(getent ahostsv4 "$1" | awk 'NR==1{print $1}')" = "$SERVER_IP" ]; }
if [ ! -f "$CERT" ] && points_here mqstudio.co && points_here www.mqstudio.co; then
  certbot certonly --webroot -w /var/www/letsencrypt -d mqstudio.co -d www.mqstudio.co \
    --agree-tos -m office@glance3d.org --no-eff-email -n --deploy-hook "systemctl reload nginx"
fi
if [ -f "$CERT" ]; then
  use_site nginx-https.conf
  echo "https://mqstudio.co is on."
else
  echo "No certificate yet: the domain does not point to this server. Change DNS, then run this script again."
fi

if grep -qE '^(MS_TENANT_ID|MS_CLIENT_ID|MS_CLIENT_SECRET|RECAPTCHA_SECRET)=$' "$ENV_FILE"; then
  echo "TO DO: fill in the empty values in $ENV_FILE, then: sudo systemctl restart mqstudio-contact"
fi
step "Done. GitHub deploy key: sudo cat $KEY"
