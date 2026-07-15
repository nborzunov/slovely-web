# chatty-web

Learner-facing web client for Chatty Slovenian. Application work is developed in feature worktrees and integrated through reviewed pull requests.

## Repository policy

- `main` is protected: direct pushes are disabled.
- Pull requests require formatting, lint, strict type checking, tests, production build, OpenAPI drift, browser smoke, and accessibility checks.
- At least one owner review is required for changes to authentication, session handling, API contracts, deployment, or security headers.
- Secrets and backend service tokens must never be exposed through public frontend environment variables.

See `CODEOWNERS` for ownership and the implementation worktree for setup instructions.
