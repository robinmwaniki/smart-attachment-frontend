# Frontend Project Status and Progress

**Overall status: IN PROGRESS**  
**Last updated: 23 December 2026**  
**Integration branch: `develop`**  
**Deployment: PAUSED**

## Product direction

Deliver a polished, responsive frontend for a university attachment and internship coordination platform. The main user groups are university administrators/coordinators, students, workplace supervisors and company/employer representatives.

The public overview communicates the product's value. Authenticated workspaces provide role-specific workflows and must use verified backend data.

## Delivered and merged into develop

- Public product overview with distinct value propositions for universities, students and employers.
- Placement lifecycle explanation covering opportunities, applications, placements, supervision, logbooks/attendance and evaluation.
- Responsive public navigation, accessible content structure and reduced-motion support.
- Keycloak initialization before React rendering, Authorization Code Flow with PKCE S256, role mapping and shared authentication state.
- Axios access-token refresh handling and safe failure states when Keycloak is unavailable.
- Regression tests for authentication lifecycle and public overview behaviour.

## In progress

- **Role-specific analytics dashboard (issue #16):** initial screenshot-matched workspace UI is merged into `develop` for all four roles: white compact sidebar, top search/profile bar, pale-blue placement overview with three metric cards, department analytics, student distribution chart and activity table.
- Dashboard content is adapted for STUDENT, COMPANY, SUPERVISOR and ADMIN roles. The initial UI is complete; live metric, distribution and activity data integration remains in progress pending verified backend endpoints.
- Counts, distributions, activity and deadlines remain explicitly unavailable until verified backend endpoints are connected; no sample records or fabricated statistics are shown.
- Connect each dashboard to backend endpoints only after authentication and authorization are verified.
- Verify full login, logout, token refresh and role-specific navigation against the running local Keycloak stack.

## Deferred / blocked

- **Sentry (issue #7):** requires a test-project DSN, CI source-map upload secret and validation that personal data, CV contents, tokens and other sensitive values are scrubbed. Do not enable replay.
- **Deployment:** intentionally paused until explicitly resumed.

## Delivery rules

1. Feature branches start from `develop`; PRs target `develop`.
2. Every feature gets its own issue and PR with clear scope, screenshots where UI changes, tests and documentation.
3. Run lint, unit tests, production build and Docker build; do not merge unless all required checks pass.
4. Keep accessibility, responsive layouts, keyboard operation and reduced-motion behaviour in acceptance criteria.
5. Update this status file and README after every meaningful change.

## Latest change log

### 23 December 2026
- Merged PR #17 for role-specific dashboard overview layouts and closed issue #16.
- Reworked the dashboard visual direction to follow the supplied CRUPT reference screenshot closely.
- Added role-specific metric cards, analytics panels, empty-state chart and recent-activity table with no fabricated data.
- Hid the public-site navigation/footer inside authenticated dashboard routes to preserve the reference's full workspace layout.
- Kept all data unavailable until connected services return verified records.
- Kept deployment paused and did not promote changes to `main`.
