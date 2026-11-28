# Agentic Testing Framework

A maintainable Playwright and TypeScript quality engineering framework for UI, API, accessibility,
visual, contract, and security testing. Allure and GitHub Actions are integrated for evidence,
reporting, and CI quality gates.

This repository does not contain an application under test. Application-specific tests and
environment URLs should be added after the target application, routes, credentials, and acceptance
criteria are identified.

## Prerequisites

- Node.js 20 or newer
- npm
- Playwright browser binaries
- Allure CLI for local report viewing

## Installation

```bash
npm ci
npx playwright install --with-deps
```

Copy `.env.example` to `.env` for local configuration. Never commit `.env` or credentials.

## Configuration

Environment values are loaded from `.env` and process variables:

- `ENVIRONMENT`: `local`, `development`, `test`, or `staging`
- `TARGET_MODE`: `demo` for the bundled registration app, or `external` for another authorized site
- `BASE_URL`: application base URL
- `API_BASE_URL`: API origin; defaults to `BASE_URL` in external mode
- `TEST_USERNAME`: optional synthetic test username
- `TEST_PASSWORD`: optional synthetic test password
- `TEST_API_TOKEN`: optional test API token
- `PLAYWRIGHT_WORKERS`: positive worker count

The framework is configured in `playwright.config.ts`. It uses isolated browser contexts,
retain-on-failure traces, only-on-failure screenshots, retain-on-failure videos, Chromium, Firefox,
and WebKit projects, and Allure results. The demo web server starts only in `demo` mode.

### Pointing the framework at another website

Set the mode and URL in `.env`:

```env
TARGET_MODE=external
BASE_URL=https://your-authorized-test-site.example
API_BASE_URL=https://your-authorized-test-site.example
```

Then run the generic browser smoke test:

```bash
npm run test:external -- --project=chromium --headed
```

The generic external smoke test opens the site's root page and checks for a successful HTTP
response and a visible document body. Demo registration tests are excluded in external mode.
External mode requires an explicit HTTP or HTTPS `BASE_URL`; it will not silently target the demo.

This smoke test only confirms basic reachability. It cannot infer a website's workflows, selectors,
expected results, authentication, or API contract. To test those, add site-specific tests under
`tests/ui/` or `tests/api/` and mark demo-only tests with `@demo`. Use only a site and environment
you are authorized to test. Prefer a non-production environment, and provide credentials through
environment variables or CI secrets.

### ZincBank exploratory example

The ZincBank example contains non-destructive checks for public navigation and empty-form
validation. It does not create an account, submit personal data, authenticate, or perform a transfer.
With `TARGET_MODE=external` and `BASE_URL=https://zincbank.cydeo.io` in `.env`, run:

```bash
npm run test:zincbank -- --project=chromium --headed
```

These are exploratory checks derived from currently observed UI behavior, not acceptance criteria
from an authoritative requirement document. Confirm expected product behavior before treating them
as release gates.

## Test Organization

```text
tests/
  unit/           Framework utility and configuration tests
  fixtures/       Reusable Playwright fixtures
  ui/             UI and end-to-end tests
  api/            API functional and contract tests
  accessibility/  Automated accessibility checks
  visual/         Visual regression tests
  component/      Component tests
```

Add application tests under these directories using descriptive, risk-oriented tags such as
`@smoke`, `@regression`, `@P0`, or `@P1`.

The draft ZincBank requirement document is available at
[`quality/zincbank-requirements.md`](./quality/zincbank-requirements.md). It distinguishes observed
behavior from unverified site claims and inferred requirements.

## Commands

```bash
npm run test
npm run test:unit
npm run test:smoke
npm run test:regression
npm run test:api
npm run test:ui
npm run test:component
npm run test:accessibility
npm run test:visual
npm run test:chromium
npm run test:firefox
npm run test:webkit
npm run test:headed
npm run test:debug
npm run lint
npm run format:check
npm run typecheck
npm run allure:generate
npm run allure:open
npm run report:summary
```

## Locator Standards

Prefer `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`, and `getByTestId`. Use CSS only
when necessary and avoid brittle XPath. Assertions should validate observable application behavior
instead of implementation details or timing.

## Test-Driven Development

1. Define the observable requirement.
2. Add a focused test.
3. Run the test and confirm an expected failure.
4. Implement the smallest framework or application behavior authorized for the task.
5. Run the test and relevant regression coverage.
6. Refactor while preserving behavior.

Do not weaken assertions or change expected application behavior to conceal defects.

## Reporting

Allure results are written to `allure-results/`. Generate the report with:

```bash
npm run allure:generate
npm run allure:open
```

Do not add secrets, tokens, private headers, or personal test data to report metadata or artifacts.
Playwright HTML, traces, screenshots, and video evidence remain available under ignored report folders.

## CI

GitHub Actions workflows validate formatting, linting, TypeScript, framework tests, browser smoke
tests, Allure evidence, and dependency security. CI uploads evidence artifacts even when tests fail.

No workflow should use production credentials or perform destructive application transactions.

## Adding a Test

1. Identify the P0/P1 user journey or API contract.
2. Define a positive scenario and relevant negative or boundary scenario.
3. Use isolated data and cleanup.
4. Use accessible locators.
5. Tag the test and add Allure metadata when useful.
6. Run it locally and through the relevant CI workflow.

## Agent Governance

Agent instructions are stored in `AGENTS.md` and `agents/`. Agents may analyze, implement, execute,
and recommend changes only within authorized environments. Agent-generated patches require review.
Healing must preserve assertions and application behavior.
