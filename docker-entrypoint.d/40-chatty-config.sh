#!/bin/sh
set -eu

cat > /usr/share/nginx/html/config.js <<EOF
window.__CHATTY_CONFIG__ = {
  VITE_API_URL: "${VITE_API_URL:-http://localhost:8080}",
  VITE_TELEGRAM_BOT_NAME: "${VITE_TELEGRAM_BOT_NAME:-}",
  VITE_GOOGLE_CLIENT_ID: "${VITE_GOOGLE_CLIENT_ID:-}",
  VITE_APP_ENV: "${VITE_APP_ENV:-production}"
};
EOF
