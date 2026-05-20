# Allure Report Summary

## Allure Reporting
Allure results will be generated from `playwright-framework/allure-results` and published to `playwright-framework/allure-report`.

## Expected Report Contents
- Test case execution status
- Steps and attachments
- Screenshots for failures
- Browser environment details
- Trace links for retries

## Notes
- Ensure Allure is installed locally or via CI tools.
- Use `npm run allure:generate` from `playwright-framework` after test execution.
