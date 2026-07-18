#!/bin/sh
set -eu

default_value() {
  sed -n "s/^$1=//p" /app/.env.defaults | head -n 1
}

cat > /usr/share/nginx/html/config.js <<EOF
window.__SLOVELY_CONFIG__ = {
  VITE_API_URL: "${VITE_API_URL:-$(default_value VITE_API_URL)}",
  VITE_TELEGRAM_BOT_NAME: "${VITE_TELEGRAM_BOT_NAME:-$(default_value VITE_TELEGRAM_BOT_NAME)}",
  VITE_GOOGLE_CLIENT_ID: "${VITE_GOOGLE_CLIENT_ID:-$(default_value VITE_GOOGLE_CLIENT_ID)}",
  VITE_APP_ENV: "${VITE_APP_ENV:-$(default_value VITE_APP_ENV)}"
};
EOF
