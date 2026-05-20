# Exploratory Testing Report

## Test Overview
Exploratory validation was performed against the Sauce Demo checkout workflow to confirm page flows, cart behavior, and checkout validation rules.

## Observations
- Login page is straightforward and requires valid credentials.
- Products page loads with item cards, pricing, and Add to Cart actions.
- Cart page displays item details and a checkout button.
- Checkout information page requires First Name, Last Name, and Zip/Postal Code.
- Checkout overview page provides item summary, payment/shipping info, and total pricing.
- Order completion page shows a success message and a Back Home button.

## Issues Found
- No severe UI defects observed in the core checkout flow.
- Validation errors are presented when checkout fields are empty.
- The site does not expose a direct API; validation is tested through UI paths.

## Validation Notes
- Mandatory checkout fields are enforced correctly.
- Total pricing reflects product subtotal plus tax.
- Cart is reset after successful order completion.

## Recommendations
- Add automated regression coverage for login, cart, checkout, and order confirmation.
- Capture screenshot evidence for key workflow pages.
- Include cross-browser validation for Chrome, Firefox, and WebKit.

## Test Artifacts
- Exploratory session note generated.
- Automation test cases created in `playwright-framework/tests`.
- Reporting structure prepared for Allure results.
