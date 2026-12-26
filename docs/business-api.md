# Business Management API Documentation

## 1. Overview

The Business Management API manages business information
within the ClickNGo website builder platform.

It allows authenticated users to create, retrieve and update
their business information for generating personalized
business websites.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs

## 3. Business Information

The business management module handles information such as:

- Business name
- Industry category
- Business description
- Email address
- Contact number
- Business address
- Business images
- Location details
- Website template selection

## 4. Business Operations

### Create Business

Allows users to submit their business details and store
them in the database.

### Retrieve Business

Retrieves existing business information to display on
the user dashboard and website preview.

### Update Business

Allows users to modify previously saved business details
and reflect the updated information on their website.

## 5. Sample Business Data

The following example represents illustrative business data.

{
  "businessName": "City Care Hospital",
  "industry": "Hospital",
  "description": "Providing quality healthcare services",
  "email": "contact@example.com",
  "phone": "9876543210",
  "address": "Hyderabad, Telangana"
}

## 6. Business Management Workflow

1. User logs into the application.
2. User selects an industry category.
3. User enters business information.
4. Frontend submits the information to the backend.
5. Backend validates the submitted data.
6. Business details are stored in MongoDB.
7. Saved information is used for website customization.
8. User can edit and update business information.

## 7. Input Validation

The following validation rules should be applied according
to the business requirements:

| Field | Validation |
|-------|------------|
| Business Name | Required and non-empty |
| Industry | Valid industry selection |
| Email | Valid email format |
| Phone Number | Valid contact number |
| Address | Valid business location |
| Images | Supported file format |

## 8. Google Maps Integration

Business location information supports the Google Maps
preview functionality.

This allows users to verify their business location
before publishing their website.

## 9. Error Handling

| Scenario | Expected Behaviour |
|----------|--------------------|
| Missing required fields | Return validation error |
| Invalid business data | Reject invalid input |
| Business not found | Return resource not found |
| Unauthorized access | Restrict access |
| Database failure | Return an appropriate error |

## 10. Security Guidelines

- Validate business information before saving.
- Restrict business modifications to authorized users.
- Prevent unauthorized access to other users' data.
- Validate uploaded images.
- Avoid exposing sensitive database information.

## 11. Testing Checklist

- Create a new business profile.
- Retrieve saved business information.
- Update existing business details.
- Verify required field validation.
- Verify image upload functionality.
- Verify Google Maps location preview.
- Verify data persistence after page refresh.
- Verify updated details on the published website.
