#!/bin/sh
set -e

# Generate /etc/msmtprc dynamically if MAIL_HOST is provided in environment
if [ -n "$MAIL_HOST" ]; then
  MAIL_PORT_VAL="${MAIL_PORT:-587}"
  MAIL_FROM_VAL="${MAIL_FROM_ADDRESS:-${MAIL_USERNAME:-noreply@microreadymixconcrete.com}}"
  MAIL_ENCRYPTION_VAL="${MAIL_ENCRYPTION:-tls}"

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

  if [ -n "$MAIL_USERNAME" ] && [ -n "$MAIL_PASSWORD" ]; then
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
password       ${MAIL_PASSWORD}
EOF

  chmod 600 /etc/msmtprc
  chown www-data:www-data /etc/msmtprc
  touch /tmp/msmtp.log
  chown www-data:www-data /tmp/msmtp.log
fi

exec "$@"
