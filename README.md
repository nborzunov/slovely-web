# Slovely — Web

The learner-facing web client for Slovely, an AI-powered Slovenian language tutor. Learners can practice conversations, receive corrections and manage learning preferences through a browser, using the same account and learning history as the Telegram client.

## Features

- Guided onboarding and account management.
- Conversational language practice, including voice recording and feedback.
- Learning preferences, topic selection and localization.
- Typed REST API integration and session handling.

## Architecture

Built with React, TypeScript and Vite. Feature modules live under [src/features](src/features); API integration, session handling, localization and reusable UI primitives live under [src/shared](src/shared).

The client uses generated TypeScript API types. Access tokens remain in memory; session refresh uses the backend's HttpOnly cookie rather than storing refresh tokens in JavaScript-readable storage.

**Stack:** React, TypeScript, Vite, i18next, Zod, Vitest and Playwright.

## Local development

Requires Node.js 22 or later and a running [Slovely REST API](https://github.com/nborzunov/slovely-rest).

```bash
cp .env.example .env.local
npm ci
npm run dev
```

Review `.env.defaults` and `.env.example` for configuration. The default API origin is `http://localhost:8080`. Never place backend secrets or service tokens in frontend environment variables.

## Verification

```bash
npm run check
npm run test:e2e
```

`npm run check` checks formatting, lint, types, unit tests and the production build. The browser suite uses Playwright.

Generated API types are checked in. Contract regeneration and drift verification require access to the separately maintained API specification; these operations are not standalone in the public checkout.

## Related repositories

- [slovely-rest](https://github.com/nborzunov/slovely-rest) — backend API
- [slovely-telegram](https://github.com/nborzunov/slovely-telegram) — Telegram client
- [slovely-admin](https://github.com/nborzunov/slovely-admin) — operator dashboard

## License

[MIT](LICENSE)
