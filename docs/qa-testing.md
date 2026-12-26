# Quality Assurance (QA) Testing Documentation

## 1. Overview

Quality Assurance (QA) testing is performed to verify that the ClickNGo Multi-Industry Website Builder works correctly, meets the project requirements, and provides a reliable user experience.

The main objective is to identify functional issues, validate application workflows, check user access, and ensure that the application works across different screen sizes.

## 2. Application Under Testing

**Project Name:** ClickNGo – Multi-Industry Website Builder

**Technology Stack:**
- Frontend: React.js, Vite, Bootstrap
- Backend: Node.js and Express.js
- Database: MongoDB Atlas and Mongoose
- Authentication: JWT and bcryptjs
- Hosting: Firebase Hosting and Render

## 3. QA Testing Objectives

The main testing objectives are:

- Verify user registration and login.
- Validate authentication and protected routes.
- Test the six-section business information form.
- Verify the four industry-specific templates.
- Test pricing plan selection.
- Validate the mock payment workflow.
- Confirm website publication after successful payment.
- Verify public website access through unique URLs.
- Test editing and updating published websites.
- Check dashboard navigation and functionality.
- Verify responsive design on different screen sizes.
- Identify and report application errors.

## 4. Functional Testing

Functional testing verifies whether each application feature works according to its requirements.

| Test ID | Feature | Test Scenario | Expected Result |
|---|---|---|---|
| QA-01 | Registration | Register with valid details | User account is created |
| QA-02 | Registration | Register with an existing email | Duplicate registration is rejected |
| QA-03 | Login | Login with valid credentials | User is authenticated |
| QA-04 | Login | Login with incorrect credentials | Appropriate error message is displayed |
| QA-05 | Authentication | Access a protected page without logging in | Access is restricted |
| QA-06 | Business Form | Enter valid company information | Information is saved |
| QA-07 | Business Form | Submit without required fields | Validation messages are displayed |
| QA-08 | Branding | Upload a company logo | Logo is displayed correctly |
| QA-09 | Services | Add services and portfolio details | Information is saved |
| QA-10 | Statistics | Enter business statistics | Statistics are displayed correctly |
| QA-11 | Reviews | Add customer testimonials | Review information is displayed |
| QA-12 | Contact | Enter contact and social information | Contact information is saved |
| QA-13 | Templates | Open the template selection page | Four templates are available |
| QA-14 | Preview | Preview a selected template | Correct business information is displayed |
| QA-15 | Pricing | Select a pricing plan | Correct plan and price are displayed |
| QA-16 | Checkout | Complete a successful mock payment | Payment is recorded successfully |
| QA-17 | Checkout | Simulate a failed payment | Website remains unpublished |
| QA-18 | Publication | Open a successfully published website | Public website loads using its unique URL |
| QA-19 | Website Editing | Update published website information | Updated information is displayed |
| QA-20 | Dashboard | Navigate through dashboard sections | Available sections open correctly |
| QA-21 | Billing | View payment history | Relevant payment records are displayed |
| QA-22 | Settings | Open and update supported account settings | Changes are saved correctly |

## 5. Integration Testing

Integration testing verifies communication between the frontend, backend, and database.

Important integration areas include:

- React frontend communicating with Express APIs.
- Login and registration APIs connected to MongoDB.
- JWT authentication protecting private API routes.
- Business form data being saved through backend APIs.
- Template and industry theme data being retrieved from MongoDB.
- Pricing plans being validated by the backend.
- Payment records being stored in MongoDB.
- Successful payments updating business website publication status.
- Public website pages retrieving data using their unique slugs.

**Expected result:** All integrated components should exchange data correctly and return appropriate responses.

## 6. Authentication and Authorization Testing

Authentication verifies the identity of a user, while authorization determines what the authenticated user is allowed to access.

The following scenarios should be tested:

| Test Scenario | Expected Result |
|---|---|
| Login with valid credentials | Access is granted |
| Login with invalid credentials | Access is denied |
| Access protected API without JWT | Request is rejected |
| Access protected API with valid JWT | Request is processed |
| Access another user's business profile | Request is rejected |
| Logout | User session is cleared |
| Use an invalid or expired token | Request is rejected |

## 7. Payment and Publication Testing

Payment testing verifies that website publication depends on payment status.

| Payment Status | Expected Website Status |
|---|---|
| Success | Paid and published |
| Pending | Unpaid and unpublished |
| Failed | Unpaid and unpublished |

Additional checks:
- Verify the selected plan and amount.
- Verify payment records are stored correctly.
- Verify that unpaid websites cannot be published.
- Verify that payment history is displayed correctly.
- Verify that successful payment is associated with the correct business profile.

The project uses a simulated payment workflow for assessment purposes. It does not represent a real financial transaction.

## 8. Responsive UI Testing

Responsive testing verifies that the application layout adapts to different screen sizes.

| Device Type | Testing Area |
|---|---|
| Desktop | Navigation, dashboard, forms, templates |
| Laptop | Page layout and content alignment |
| Tablet | Responsive navigation and form layout |
| Mobile | Menu, buttons, cards, forms, and scrolling |

**Expected result:** Pages should remain readable and usable without unwanted horizontal scrolling or overlapping elements.

## 9. Error Handling and Edge Case Testing

The following edge cases should be tested:

- Empty form submission.
- Invalid email format.
- Duplicate user registration.
- Invalid login credentials.
- Missing or invalid JWT.
- Invalid business profile ID.
- Duplicate company names.
- Duplicate website slugs.
- Empty optional gallery or social links.
- Broken or unavailable images.
- Invalid pricing plan.
- Incorrect payment amount.
- Failed or pending payment.
- Unauthorized business profile updates.
- Backend or database connection failure.

The application should display understandable error messages and avoid exposing sensitive information.

## 10. Performance and Compatibility Testing

The application should be checked for:

- Reasonable page loading time.
- Proper loading of images and templates.
- Correct API response handling.
- Stable navigation between pages.
- Compatibility with modern browsers.
- Consistent layout across supported devices.
- Proper handling of slow or failed network requests.

## 11. Testing Tools

| Tool | Purpose |
|---|---|
| Postman | Testing backend API endpoints |
| MongoDB Atlas | Checking stored database records |
| Browser Developer Tools | Checking console errors, network requests, and responsive layouts |
| Vitest / React Testing Library | Testing frontend components, if configured |
| Node.js test runner / Jest | Running backend automated tests, depending on project configuration |
| GitHub | Tracking code changes and issues |
| Firebase Hosting | Checking the deployed frontend |
| Render | Checking the deployed backend |

## 12. QA Test Execution Summary

Record actual results after executing the test cases.

| Testing Category | Status |
|---|---|
| Registration and Login | Update after testing |
| Business Information Form | Update after testing |
| Template Selection and Preview | Update after testing |
| Pricing and Checkout | Update after testing |
| Payment and Publication | Update after testing |
| Dashboard and Billing | Update after testing |
| Settings | Update after testing |
| Responsive UI | Update after testing |
| API Integration | Update after testing |
| Database Integration | Update after testing |
| Deployment Verification | Update after testing |

## 13. Bug Reporting Process

When an issue is identified, record the following information:

1. Bug ID.
2. Bug title.
3. Steps to reproduce the issue.
4. Expected result.
5. Actual result.
6. Screenshot or error message, if available.
7. Severity and priority.
8. Current status.

After fixing an issue, repeat the relevant test case to verify the correction. This process is called regression testing.

## 14. Conclusion

QA testing helps ensure that ClickNGo provides a functional, secure, responsive, and reliable website-building experience.

By testing authentication, business profile management, templates, pricing, simulated payments, website publication, dashboard features, and database integration, the team can identify issues and improve the overall quality of the application.
