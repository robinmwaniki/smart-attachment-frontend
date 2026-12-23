# Smart Attachment Frontend

> **Project status: IN PROGRESS.** This React application is the customer-facing frontend for the Smart Attachment & Internship Management Platform. Feature integration continues on `develop`; deployment is intentionally paused.
>
> **Latest update — 23 December 2026:** the public product overview, Keycloak authentication lifecycle improvements and screenshot-matched role-specific analytics workspaces have been merged into `develop`. Live dashboard data integration and end-to-end Keycloak runtime verification remain in progress.

React + TypeScript single-page application for the Smart Attachment & Internship Management Platform. This repository is separate from the Spring Boot API.

## Current delivery status

| Area | Status | Notes |
| --- | --- | --- |
| Public product overview | Completed | University, student and employer value propositions, placement lifecycle, workspace preview and responsive navigation |
| Keycloak startup and auth lifecycle | Completed | Single initialization, PKCE, role mapping, token refresh and safe failure states have regression coverage |
| Role-specific dashboard workspaces | Completed (initial UI) | Screenshot-matched role-specific overview layouts are merged; live metrics and workflow integration still require verified backend endpoints |
| Sentry monitoring | Initial integration implemented | Optional DSN, React 19 error capture, recovery boundary and sensitive-data scrubbing are implemented; event delivery and source-map upload await project credentials |
| Deployment | Paused | No deployment work until explicitly resumed |

See [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md) for the progress log and delivery rules.

## Stack
- React 19, TypeScript (strict), Vite
- React Router, TanStack Query and Axios
- Keycloak JS (OIDC Authorization Code Flow + PKCE S256)
- Tailwind CSS v4
- Vitest and React Testing Library
- Docker + Nginx; GitHub Actions CI

## Requirements
- Node.js 22.12+ and npm 10.9+
- A running backend API and Keycloak realm for authenticated workflows

## Local development
1. Clone the repository and switch to `develop` for integration work.
2. Install dependencies: `npm install`.
3. Copy `.env.example` to `.env` and set the public frontend configuration.
4. Start Vite: `npm run dev`.

The public overview works without Keycloak. Protected areas remain unavailable until Keycloak is configured and reachable.

## Environment
| Variable | Purpose |
| --- | --- |
| `VITE_API_BASE_URL` | Backend API base URL, e.g. `http://localhost:8080/api/v1` |
| `VITE_KEYCLOAK_URL` | Keycloak base URL |
| `VITE_KEYCLOAK_REALM` | Realm name |
| `VITE_KEYCLOAK_CLIENT_ID` | Public SPA client ID |
| `VITE_SENTRY_DSN` | Optional public Sentry project DSN; empty disables monitoring |
| `VITE_APP_RELEASE` | Optional release identifier for correlating events |

Every `VITE_*` value is exposed to the browser. Never put passwords, client secrets, Sentry auth tokens, private keys or database credentials in these variables. Sentry error monitoring remains disabled when `VITE_SENTRY_DSN` is empty. Session replay and performance tracing are disabled. Before enabling a production DSN, configure the secure CI source-map upload token and verify event delivery in a dedicated test project. Configure Keycloak as a public client, enable Standard Flow, require PKCE S256, and register exact development/production redirect URIs and web origins.

## Authentication startup
- The OIDC adapter is initialized once before React renders. This prevents protected routes from briefly treating an unresolved session as anonymous.
- Login, logout and token-refresh events update the shared authentication context.
- The Axios API client obtains a current access token from the Keycloak adapter and refreshes it before protected requests.
- Tokens are not copied into localStorage or sessionStorage by application code.
- If Keycloak is not configured, the public overview remains available and protected routes explain that authentication is unavailable.
- If Keycloak is configured but cannot be reached, protected routes show an availability message instead of silently treating the configuration as disabled.

Keycloak server/realm setup and Spring Boot Resource Server validation are tracked in the backend repository's issue #20:
https://github.com/robinmwaniki/Smart-Attachment_-Internship-Management-Platform/issues/20

The API must independently validate bearer tokens and enforce authorization. Hiding a route in React is not a security boundary. Application profile and workflow data remain in the backend database. Link accounts using Keycloak immutable subject (`sub`), not email.

## Quality checks
```bash
npm run lint
npm test
npm run build
npm run test:coverage
```

## Docker
```bash
docker build -t smart-attachment-frontend .
docker run --rm -p 8081:80 smart-attachment-frontend
```
Open `http://localhost:8081`.

## Project structure
- `src/auth`: Keycloak initialization, auth context and route guards
- `src/components`: shared layout and UI components
- `src/pages`: public and role landing pages
- `src/lib`: API client and cross-cutting utilities
- `.github/workflows`: CI checks

## Delivery workflow
Create feature branches from `develop`; each feature should have its own issue and pull request targeting `develop`. Merge only after all required CI checks pass. Promote to `main` only after integration checks and end-to-end validation pass. Keep the README status and progress log current after every meaningful change.
