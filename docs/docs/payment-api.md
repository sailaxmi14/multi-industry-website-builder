# Payment API Documentation

## 1. Overview

The Payment API manages the website purchasing process
within the ClickNGo platform.

It enables users to select a website template, review
pricing, complete payment and access publishing features.

Stripe test mode is used to simulate payment transactions
without processing real money.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Stripe Payment Gateway
- Stripe Webhooks

## 3. Template Pricing

The application supports four fixed pricing tiers.

| Template Tier | Price |
|---------------|-------|
| Tier 1 | ₹999 |
| Tier 2 | ₹1,999 |
| Tier 3 | ₹2,999 |
| Tier 4 | ₹3,999 |

## 4. Payment Workflow

1. User logs into the application.
2. User enters business information.
3. User selects a website template.
4. The application displays the order summary.
5. The backend creates a Stripe Checkout session.
6. User completes the test payment.
7. Stripe sends payment events to the backend.
8. The backend verifies payment status.
9. Payment information is stored in the database.
10. The website becomes eligible for publishing.

## 5. Stripe Checkout

Stripe Checkout provides the payment interface for
completing website purchases.

The checkout process includes:

- Selected template information
- Payment amount
- Currency
- Checkout session creation
- Success redirection
- Cancellation redirection

## 6. Stripe Webhook

### Endpoint

POST /api/payments/webhook

The webhook endpoint receives payment-related events
from Stripe.

### Webhook Responsibilities

- Receive Stripe payment events.
- Verify webhook signatures.
- Identify the associated order.
- Verify successful payment.
- Update payment status in the database.
- Prevent duplicate payment processing.

## 7. Payment Status Management

| Status | Description |
|--------|-------------|
| Pending | Payment has been initiated |
| Paid | Payment has been verified |
| Failed | Payment was unsuccessful |
| Cancelled | Checkout was cancelled |

These represent expected payment scenarios. Actual
database status values depend on the implementation.

## 8. Environment Configuration

Payment integration requires configuration for:

- Stripe secret key
- Stripe webhook signing secret
- Frontend application URL
- Payment success URL
- Payment cancellation URL

Sensitive credentials must be stored in environment
variables and excluded from version control.

## 9. Error Handling

| Scenario | Expected Behaviour |
|----------|--------------------|
| Invalid template | Reject checkout request |
| Invalid payment amount | Prevent payment processing |
| Payment failure | Display appropriate error |
| Cancelled checkout | Allow payment retry |
| Invalid webhook signature | Reject webhook request |
| Duplicate payment event | Prevent duplicate processing |
| Payment not verified | Restrict website publishing |

## 10. Security Guidelines

- Verify payment amounts on the backend.
- Retrieve template prices from trusted server-side data.
- Validate Stripe webhook signatures.
- Protect payment-related user endpoints.
- Never expose Stripe secret keys to the frontend.
- Avoid storing sensitive card information.
- Confirm payment before publishing a website.

## 11. Payment Testing Checklist

- Verify all four template prices.
- Verify order summary details.
- Verify Stripe Checkout session creation.
- Complete a successful test payment.
- Verify payment cancellation behaviour.
- Verify failed payment handling.
- Verify webhook event processing.
- Verify payment status in the database.
- Verify website publishing after successful payment.
- Verify duplicate event handling.

## 12. Testing Environment

ClickNGo uses Stripe test mode for development
and assessment purposes.

All payment testing should be performed using
Stripe test credentials and test payment methods.
