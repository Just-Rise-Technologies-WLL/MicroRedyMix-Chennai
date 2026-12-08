#!/bin/sh
set -e

# 1. Generate /etc/msmtprc dynamically if MAIL_HOST is provided in environment
if [ -n "$MAIL_HOST" ]; then
  MAIL_PORT_VAL="${MAIL_PORT:-587}"
  MAIL_FROM_VAL="${MAIL_FROM_ADDRESS:-${MAIL_USERNAME:-noreply@microreadymixconcrete.com}}"
  MAIL_ENCRYPTION_VAL="${MAIL_ENCRYPTION:-tls}"

  # Automatically strip spaces from 16-char Google App Passwords (e.g. "abcd efgh ijkl mnop")
  if [ "$MAIL_HOST" = "smtp.gmail.com" ]; then
    MAIL_PASS_VAL=$(printf '%s' "$MAIL_PASSWORD" | tr -d ' ')
  else
    MAIL_PASS_VAL="$MAIL_PASSWORD"
  fi

  if [ "$MAIL_PORT_VAL" = "465" ] || [ "$MAIL_ENCRYPTION_VAL" = "ssl" ]; then
    TLS_ON="on"
    STARTTLS_ON="off"
  elif [ "$MAIL_ENCRYPTION_VAL" = "none" ]; then
    TLS_ON="off"
    STARTTLS_ON="off"
  else
    TLS_ON="on"
    STARTTLS_ON="on"
  fi

  if [ -n "$MAIL_USERNAME" ] && [ -n "$MAIL_PASS_VAL" ]; then
    AUTH_MODE="on"
  else
    AUTH_MODE="off"
  fi

  cat > /etc/msmtprc <<EOF
defaults
auth           ${AUTH_MODE}
tls            ${TLS_ON}
tls_starttls   ${STARTTLS_ON}
tls_trust_file /etc/ssl/certs/ca-certificates.crt
logfile        /tmp/msmtp.log

account        default
host           ${MAIL_HOST}
port           ${MAIL_PORT_VAL}
from           ${MAIL_FROM_VAL}
user           ${MAIL_USERNAME}
password       ${MAIL_PASS_VAL}
EOF

  chmod 600 /etc/msmtprc
  chown www-data:www-data /etc/msmtprc
  touch /tmp/msmtp.log
  chown www-data:www-data /tmp/msmtp.log
fi

# 2. Inject runtime Analytics, Google Tag Manager, Google Ads & Meta/Facebook Pixel IDs from .env
#    Allows updating IDs in .env with `sudo docker compose up -d` (no image rebuild required!)
if [ -d "/usr/share/nginx/html" ]; then
  php -r '
    $cfg = [
      "gaId"                 => getenv("VITE_GA_ID") ?: "",
      "gtmId"                => getenv("VITE_GTM_ID") ?: "",
      "gadsId"               => getenv("VITE_GADS_ID") ?: "",
      "gadsLeadLabel"        => getenv("VITE_GADS_LEAD_LABEL") ?: "",
      "fbPixelId"            => getenv("VITE_FB_PIXEL_ID") ?: "",
      "clarityId"            => getenv("VITE_CLARITY_ID") ?: "",
      "gscVerification"      => getenv("VITE_GSC_VERIFICATION") ?: "",
      "fbDomainVerification" => getenv("VITE_FB_DOMAIN_VERIFICATION") ?: "",
      "turnstileSiteKey"     => getenv("VITE_TURNSTILE_SITE_KEY") ?: ""
    ];
    file_put_contents(
      "/usr/share/nginx/html/tracking-config.js",
      "window.__MRM_TRACKING__ = " . json_encode($cfg, JSON_UNESCAPED_SLASHES) . ";\n"
    );
  '
  chown www-data:www-data /usr/share/nginx/html/tracking-config.js
fi

exec "$@"
