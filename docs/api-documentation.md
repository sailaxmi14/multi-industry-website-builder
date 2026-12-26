
# ClickNGo - API Documentation

## 1. Overview

The ClickNGo backend provides REST APIs for communication
between the frontend application and the database.

## 2. Backend Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- Stripe

## 3. Authentication APIs

Authentication services support:

- User registration
- User login
- Authentication verification
- Protected resource access

## 4. Business Management APIs

Business management services support:

- Creating business information
- Retrieving business details
- Updating business information
- Managing business images
- Storing industry-specific information

## 5. Template APIs

Template services provide access to available website
templates and their respective pricing information.

## 6. Payment APIs

Payment services are responsible for:

- Initiating test-mode checkout
- Processing payment information
- Verifying payment status
- Recording payment details
- Supporting order confirmation

## 7. Website Publishing APIs

Website publishing services support:

- Unique website URL generation
- Published website retrieval
- Website content updates
- Public website access

## 8. API Endpoint Reference

Complete this table using the implemented backend routes.

| Method | Endpoint | Purpose | Authentication |
|--------|----------|---------|----------------|
| POST | /auth/login | User login | Public |

## 9. HTTP Status Code Reference

| Status Code | Meaning |
|-------------|---------|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Bad request |
| 401 | Authentication required |
| 403 | Access forbidden |
| 404 | Resource not found |
| 409 | Resource conflict |
| 500 | Internal server error |

## 10. API Configuration

The backend requires configuration for:

- Database connection
- Server port
- Authentication
- Payment gateway
- Frontend origin
- Webhook verification

## 11. Integration Testing

| Module | Status |
|--------|--------|
| Authentication APIs | Pending |
| Business APIs | Pending |
| Template APIs | Pending |
| Payment APIs | Pending |
| Publishing APIs | Pending |

## 12. Security Guidelines

- Keep credentials outside the source repository.
- Validate incoming request data.
- Restrict access to protected resources.
- Verify payment status before publishing.
- Avoid exposing sensitive database information.
