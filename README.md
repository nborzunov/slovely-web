# chatty-web

Learner-facing browser client for the Chatty Slovenian tutor. It shares the internal user account, learning settings, state, and conversation history with Telegram.

## Local setup

```bash
cp .env.example .env.local
# Safe public defaults are committed in .env.defaults; add only deployment overrides locally.
npm install
npm run dev
```

The default API is `http://localhost:8080`. Provider client IDs are public identifiers; secrets and service tokens must never be placed in frontend environment variables.

## Commands

- `npm run dev` - local Vite server
- `npm run check` - formatting, lint, types, tests, and production build
- `npm run contract:generate` - regenerate API types from `openapi/openapi.yaml`
- `npm run test:e2e` - Playwright browser suite

## Architecture

Feature code lives under `src/features`; API/session infrastructure, localization, design tokens, and primitives live under `src/shared`. The checked-in OpenAPI snapshot is copied from `chatty-spec/api/openapi.yaml`, then used to generate deterministic TypeScript types.

Access tokens remain in memory. Refresh uses the backend's HttpOnly, Secure, SameSite cookie with `credentials: include`; the app does not persist refresh tokens in JavaScript-readable storage.

## Repository policy

- `main` is protected: direct pushes are disabled.
- Pull requests require formatting, lint, strict type checking, tests, production build, OpenAPI drift, browser smoke, and accessibility checks.
- At least one owner review is required for changes to authentication, session handling, API contracts, deployment, or security headers.
- Secrets and backend service tokens must never be exposed through public frontend environment variables.

See `CODEOWNERS` for ownership and the implementation worktree for setup instructions.
