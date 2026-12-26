# ClickNGo - Backend Documentation

## 1. Overview

ClickNGo is a multi-industry website builder that enables users
to create, customize, purchase and publish business websites
without requiring programming knowledge.

The backend manages authentication, business information,
template selection, payment processing and website publishing.

## 2. Technology Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| MongoDB | Database management |
| Mongoose | Database schema and data management |
| Stripe | Test-mode payment integration |
| CORS | Frontend and backend communication |
| dotenv | Environment variable management |

## 3. Backend Modules

### User Authentication

- User registration and login
- User authentication and session management
- Protected resource access

### Business Management

- Create and store business information
- Retrieve existing business details
- Update business information
- Manage industry-specific business content

### Template Management

- Retrieve available website templates
- Support industry-specific website customization
- Manage template selection and pricing

### Payment Integration

- Stripe test-mode checkout
- Payment status verification
- Order confirmation
- Payment record management

### Website Publishing

- Generate unique website URLs
- Retrieve published website information
- Display updated business details
- Manage website publishing status

## 4. Application Workflow

1. User registers or logs into the application.
2. User enters business information.
3. Business details are stored in MongoDB.
4. User selects an industry-specific template.
5. User previews the selected website.
6. User completes the test payment.
7. Backend verifies the payment status.
8. A unique website URL is generated.
9. User accesses the published website.
10. User can update business information.

## 5. Template Pricing

| Template Tier | Price |
|---------------|-------|
| Tier 1 | ₹999 |
| Tier 2 | ₹1,999 |
| Tier 3 | ₹2,999 |
| Tier 4 | ₹3,999 |

## 6. Environment Configuration

The backend requires environment-specific configuration
for the following services:

- Server port
- MongoDB connection
- Authentication secrets
- Stripe secret key
- Stripe webhook secret
- Frontend origin URL

Sensitive credentials must be stored in environment variables
and excluded from the Git repository.

## 7. Deployment

| Component | Platform |
|-----------|----------|
| Frontend | Firebase Hosting |
| Backend | Render |
| Database | MongoDB Atlas |
| Payment Gateway | Stripe Test Mode |

## 8. Error Handling

The backend should handle the following scenarios:

- Invalid user credentials
- Missing required fields
- Unauthorized requests
- Invalid business information
- Payment failures
- Database connection errors
- Invalid website URLs

## 9. Payment Testing

The application uses Stripe test mode for payment testing.
No real-money transactions are required during evaluation.

## 10. Project Purpose

The backend provides the services required to create,
manage and publish industry-specific business websites
through a centralized platform.
