# Test Strategy

## Risk Model

Risk is calculated as Impact x Likelihood on a 1–5 scale.

- P0: Authentication, authorization, critical data integrity, security, or high-impact transactions.
- P1: Primary workflows and critical APIs.
- P2: Secondary workflows and routine reporting.
- P3: Low-impact and cosmetic behavior.

## Test Layers

Unit tests cover framework utilities and deterministic data. Component tests cover isolated UI
behavior where supported. API tests cover HTTP behavior, schemas, authentication, authorization,
CRUD, and errors. Integration tests cover application dependencies. Playwright tests cover complete
critical workflows. Smoke tests provide fast CI feedback. Regression tests focus on risk and changed
areas. Accessibility, visual, contract, and security testing supplement functional coverage.

## Quality Gates

- TypeScript and lint checks pass.
- No unintended skipped tests.
- P0 and P1 smoke coverage passes.
- No unresolved critical failures.
- Evidence and Allure results are available.
- No secrets are present in code or generated reports.
