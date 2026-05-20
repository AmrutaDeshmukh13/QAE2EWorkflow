# Test Scenarios

## Positive Test Scenarios

### TS1: Login and add product to cart
- Login as `standard_user`.
- Add the first available product to cart.
- Confirm the cart badge count updates.

### TS2: Cart review and proceed to checkout
- Open cart page.
- Verify item details and total price.
- Click Checkout and verify checkout information page.

### TS3: Complete checkout flow
- Fill valid shipping information.
- Continue to checkout overview.
- Verify item summary, subtotal, tax, and total.
- Finish order and verify confirmation page.

## Negative Test Scenarios

### TS4: Checkout information field validation
- Leave First Name empty, attempt to continue.
- Confirm required field error.
- Repeat for Last Name and Zip/Postal Code.

### TS5: Invalid checkout field values
- Enter invalid characters in checkout fields.
- Confirm validation prevents progression.

### TS6: Cancel checkout flow
- Start checkout and click Cancel on overview page.
- Verify return to cart page.

## Boundary Scenarios
- Add exactly one item and verify cart/subtotal.
- Verify cart review with multiple items if available.
- Confirm checkout information form blocks empty fields.

## Error Handling Scenarios
- Validate error message text on required fields.
- Validate that the cart page does not proceed if the cart is empty.

## Requirement Traceability Matrix

| Requirement | Scenario | Status |
|---|---|---|
| AC1: Cart Review | TS1, TS2 | Covered |
| AC2: Checkout Info Entry | TS2, TS4, TS5 | Covered |
| AC3: Order Overview | TS3, TS6 | Covered |
| AC4: Order Completion | TS3 | Covered |
| AC5: Error Handling | TS4, TS5 | Covered |

## QA Checklist
- [ ] Login flow validated
- [ ] Cart review validated
- [ ] Checkout page validations validated
- [ ] Order overview and totals validated
- [ ] Order completion validated
- [ ] Negative validation tests created
- [ ] Reports generated
- [ ] Allure integration configured
