# Playwright Home Assignment - SauceDemo

## Git Repo Link
Add your Git repository URL here after pushing:
- `<YOUR_GIT_REPO_LINK>`

## Objective Coverage
This solution includes:
- Required project structure: `tests/`, `pages/`, `utils/`
- Page Object Model for selector/action separation
- Debug support with screenshots and traces on failure
- Config-driven `baseURL` via Playwright config and `BASE_URL` env override
- Authentication, purchase flow, and data validation scenarios for https://www.saucedemo.com/

## Project Structure
```text
.
|-- pages/
|   |-- BasePage.ts
|   |-- CartPage.ts
|   |-- CheckoutPage.ts
|   |-- InventoryPage.ts
|   `-- LoginPage.ts
|-- tests/
|   |-- auth.spec.ts
|   |-- data-validation.spec.ts
|   `-- purchase.spec.ts
|-- utils/
|   `-- testData.ts
|-- .env.example
|-- playwright.config.ts
|-- package.json
|-- tsconfig.json
`-- README.md
```

## Setup
```bash
npm install
npx playwright install
```

## Credentials (Hybrid Approach)
The suite reads credentials from environment variables first, then falls back to public SauceDemo defaults.

Optional local setup:
```bash
cp .env.example .env.local
```

Supported variables:
- `SAUCE_USERNAME`
- `SAUCE_PASSWORD`
- `SAUCE_INVALID_USERNAME`
- `SAUCE_INVALID_PASSWORD`

## How To Run Tests
### Headless
```bash
npm test
# or
npm run test:headless
```

### Headed
```bash
npm run test:headed
```

### In Parallel
```bash
npm run test:parallel
```

## Traces and Screenshots
The suite is configured in `playwright.config.ts` with:
- `screenshot: 'only-on-failure'`
- `trace: 'retain-on-failure'`
- `video: 'retain-on-failure'`

## Test Coverage
### Scenario A - Authentication
Implemented in `tests/auth.spec.ts`:
- Valid login succeeds
- Invalid login fails with correct error message assertion

### Scenario B - Purchase Flow
Implemented in `tests/purchase.spec.ts`:
- Login
- Add one item to cart
- Checkout
- Assert completion page/message

### Scenario C - Simple Data Validation
Implemented in `tests/data-validation.spec.ts`:
- Cart badge count updates to `1` after add-to-cart
- Item price stays consistent between inventory and cart

## Scalability and Maintainability Design
- Used Page Object Model to centralize selectors and reusable user actions.
- Kept tests business-focused and readable, with implementation detail moved to page classes.
- Centralized static test data in `utils/testData.ts` for easier updates.
- Used config-level defaults (`baseURL`, retry behavior, diagnostics) to avoid duplication.

## Practices Used To Minimize Flaky Tests
- Preferred stable locators (`data-test`) over brittle CSS/XPath.
- Relied on Playwright auto-waiting and web-first assertions.
- Added explicit readiness assertions (URL/title checks) at key page transitions.
- Avoided hard waits (`waitForTimeout`) entirely.
- Kept tests isolated and deterministic by using known test data.

## If This Suite Grows To 1,000 Tests
The first change would be introducing role-based authenticated storage states through Playwright fixtures (instead of UI login in most tests). This gives the largest immediate payoff by reducing runtime and lowering flakiness from repeated login flows, while keeping test intent focused on the feature under test.
