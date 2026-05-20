# QAE2E Playwright Framework

This folder contains a Playwright-based automation framework for the Sauce Demo checkout workflow.

## Structure
- `tests/` - E2E automation suites
- `pages/` - Page object models
- `fixtures/` - Reusable fixture definitions
- `test-data/` - Test data definitions
- `reports/` - Playwright HTML reports
- `allure-results/` - Allure raw results
- `allure-report/` - Generated Allure dashboard

## Setup
1. `npm install`
2. `npx playwright install --with-deps`

## Run tests
- `npm test`
- `npm run test:smoke`
- `npm run test:regression`

## Reporting
- `npm run allure:generate`
- `npm run allure:open`
