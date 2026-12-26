# Payment Model Documentation

## 1. Overview

ClickNGo uses a payment management system to handle website plan purchases. Users can select a pricing plan for their business website and complete a simulated checkout process.

The payment module is responsible for:
- Managing website plan purchases.
- Storing payment transaction details.
- Tracking payment status.
- Updating website payment and publication status.
- Maintaining payment history.

The application uses a mock payment flow for demonstration and assessment purposes. It does not process real customer payments.

## 2. Payment Model

The payment model is implemented using **MongoDB and Mongoose**.

**Model name:** Payment / OrderPayment (use the actual model name from the backend).

**Collection:** Determined by the Mongoose model configuration.

Each payment record stores information about the user, business website, selected plan, amount, transaction reference, and payment status.

## 3. Payment Data Structure

The payment record may contain the following fields. Confirm the exact field names and types against the project's Payment model.

| Field | Description |
|---|---|
| userId | Reference to the user who made the payment |
| businessProfileId | Reference to the associated business website |
| planName | Name of the selected pricing plan |
| amount | Amount payable for the selected plan |
| currency | Payment currency, such as INR |
| transactionId | Unique payment transaction reference |
| paymentMethod | Payment method or mock payment method |
| paymentStatus | Current payment status |
| createdAt | Payment creation date |
| updatedAt | Last payment update date |

## 4. Available Pricing Plans

ClickNGo provides four pricing plans.

| Plan | Price |
|---|---:|
| Basic | ₹999 |
| Standard | ₹1,999 |
| Professional | ₹2,999 |
| Premium | ₹3,999 |

The backend should validate the selected plan and calculate the amount using trusted server-side pricing data rather than relying on the amount submitted by the frontend.

## 5. Payment Status

The application supports three payment statuses:

### Success
- Indicates that the simulated payment was successful.
- The payment record is stored with a successful status.
- The associated business website is marked as paid.
- The website can be published and accessed through its unique URL.

### Pending
- Indicates that the payment is not yet completed.
- The payment record is retained for tracking.
- The website must remain unpublished until payment succeeds.

### Failed
- Indicates that the payment attempt was unsuccessful.
- The failed payment is retained in payment history.
- The website must not be marked as paid or published.

## 6. Payment Workflow

The payment process follows these steps:

1. The user registers and logs in to ClickNGo.
2. The user creates a business profile by completing the business information form.
3. The user selects an industry-specific website template.
4. The user chooses one of the available pricing plans.
5. The application displays the selected plan and its price.
6. The user proceeds to the mock checkout.
7. The backend validates the user, business profile, plan, and amount.
8. A payment record is created and its status is updated.
9. If payment succeeds, the associated website is marked as paid and published.
10. The user can access the published website through its unique URL.

## 7. Payment and Website Relationship

Payment records are associated with their corresponding users and business profiles.

The relationship helps the application:
- Identify which user initiated a payment.
- Identify which website the payment belongs to.
- Display payment history in the dashboard.
- Verify payment status before publishing a website.
- Prevent unpaid websites from being published.

A successful payment should update the corresponding business profile's payment and publication fields.

## 8. Payment API Integration

The payment functionality is handled through backend API endpoints.

The exact endpoint paths should match the routes implemented in the project.

Typical payment operations include:

| Operation | Purpose |
|---|---|
| Create checkout | Initiates a payment for a selected plan |
| Get payment details | Retrieves payment information |
| Get payment history | Displays previous payment records |
| Verify payment | Checks whether a payment is successful |
| Update payment status | Updates the payment result where supported |

All payment-related APIs must validate user authentication and business-profile ownership.

## 9. Security and Validation

The payment module follows these security practices:

- Protected payment APIs require authentication.
- Users can only initiate payments for their own business profiles.
- Plan prices are validated on the backend.
- Payment status must be controlled by backend logic.
- Transaction references should be unique where applicable.
- Duplicate checkout requests should not create duplicate successful payments.
- Payment records should be stored in MongoDB.
- Sensitive credentials and payment-provider secrets must not be committed to GitHub.

**Important:** The current assessment implementation uses simulated payments. A mock success response must not be represented as a real payment-provider verification.

## 10. Testing Scenarios

The following scenarios should be tested:

| Test Scenario | Expected Result |
|---|---|
| Select Basic plan | Correct plan and ₹999 price displayed |
| Select Standard plan | Correct plan and ₹1,999 price displayed |
| Select Professional plan | Correct plan and ₹2,999 price displayed |
| Select Premium plan | Correct plan and ₹3,999 price displayed |
| Successful mock payment | Payment saved and website marked paid |
| Pending payment | Website remains unpublished |
| Failed payment | Website remains unpublished |
| Unauthenticated checkout | Request rejected |
| Access another user's profile | Request rejected |
| Invalid plan name | Request rejected |
| Incorrect amount | Backend rejects the request |
| Duplicate payment request | Duplicate successful payment prevented |

These are test cases to execute; mark them as passed only after verifying the actual application behavior.

## 11. Conclusion

The ClickNGo payment module connects pricing plans, payment records, and website publication. It provides a structured way to manage simulated transactions, maintain payment history, and ensure that only successfully paid websites can be published.
