# Release and operations

## Public configuration

- `VITE_API_URL`: deployed `slovely-rest` origin
- `VITE_TELEGRAM_BOT_NAME`: Telegram bot public name registered for the deployed hostname
- `VITE_GOOGLE_CLIENT_ID`: Google OAuth public client ID registered for the deployed hostname
- `VITE_APP_ENV`: `staging` or `production`

The production container writes these values to `/config.js` at startup. They are public by design. Never place secrets or service tokens in these variables.

## Supported launch baseline

The initial catalog includes English, Slovenian, and Russian. Verify the latest stable Chrome, Safari, Firefox, iOS Safari, and Android Chrome at 320px, 390px, 768px, 1280px, and 1440px widths. Accepted recording types are negotiated in this order: WebM Opus, MP4 audio, then WebM.

## Session and mutation safety

The access token is memory-only. Refresh uses the backend HttpOnly, Secure, SameSite cookie. Practice mutations use idempotency keys and are never automatically retried after ambiguous failures.

## Rollback

Remove public routing to the frontend deployment. Telegram and backend processing remain available. No learner data is stored in the frontend deployment.
