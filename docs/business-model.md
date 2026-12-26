# ClickNGo – Business Profile Model Documentation

## 1. Introduction

The BusinessProfile model is one of the core components of the ClickNGo Multi-Industry Website Builder application.

It stores the business information required to create, customize, and publish professional websites for different industries.

Users can enter their company details, select an industry, add services and images, choose a website template, select a pricing plan, and publish their website after successful payment.

The BusinessProfile model is implemented using Mongoose and stores data in MongoDB.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | Stores business profile information |
| Mongoose | Defines business profile schemas |
| Node.js | Backend runtime |
| Express.js | Handles business profile APIs |
| JWT | Authenticates users |
| Zod | Validates incoming business data |
| React | Provides the business creation interface |

## 3. BusinessProfile Model Overview

- **Model Name:** BusinessProfile
- **Collection Name:** businessprofiles
- **Database:** MongoDB
- **ODM:** Mongoose

The model connects business information with its owner and manages website creation, customization, payment status, and publishing.

## 4. Business Profile Schema

The BusinessProfile model stores information entered through the six-section business creation form.

| Field / Information | Description |
|---|---|
| `userId` | Reference to the user who owns the business profile |
| Company information | Stores company name and business details |
| Industry | Stores the selected business industry |
| Branding information | Stores branding and founder details |
| Services | Stores business services |
| Portfolio and gallery | Stores portfolio information and image references |
| Business statistics | Stores business achievements and statistics |
| Reviews | Stores customer testimonials and ratings |
| Contact information | Stores phone, email, and address |
| Social links | Stores business social media links |
| `slug` | Unique URL-friendly website identifier |
| `selectedPlan` | Stores the selected pricing plan |
| `price` | Stores the selected plan price |
| `isPaid` | Indicates successful payment |
| `isPublished` | Indicates whether the website is published |
| Timestamps | Store creation and modification dates |

The exact field names and nested schema structures must match the actual `BusinessProfile` Mongoose model.

## 5. Six-Section Business Creation Form

ClickNGo provides a six-section form for collecting business information.

### Section 1: Company Information

This section collects basic business details.

Examples:
- Company name.
- Business tagline.
- Industry selection.
- Company description.

### Section 2: Branding and Founder Information

This section collects branding and founder-related information.

Examples:
- Company logo.
- Founder name.
- Founder designation.
- Founder description.
- Branding information.

Founder information is optional for the Basic plan. Higher plans provide founder profile features according to their plan restrictions.

### Section 3: Services, Portfolio, and Gallery

This section collects information about the products and services offered by the business.

Examples:
- Service names.
- Service descriptions.
- Portfolio details.
- Gallery images.
- Project information.

### Section 4: Business Statistics

This section displays important business achievements.

Examples:
- Years of experience.
- Number of completed projects.
- Number of customers.
- Other business statistics.

### Section 5: Reviews and Testimonials

This section stores customer feedback.

Examples:
- Customer name.
- Review description.
- Customer rating.
- Testimonial information.

It also supports the business location through a free Google Maps embed.

### Section 6: Contact Details

This section collects information that allows customers to contact the business.

Examples:
- Phone number.
- Email address.
- Business address.
- Opening hours.
- Social media links.
- Map and location information.

## 6. Supported Industries

ClickNGo supports four industries.

| Industry | Theme Color | Example Business |
|---|---|---|
| Healthcare | Blue | Hospital or clinic |
| IT & Software | Grey / Slate | Software development company |
| Real Estate | Green | Real estate agency |
| Restaurant | Terracotta | Restaurant or food business |

The selected industry determines the visual theme applied to the generated website.

## 7. Business Profile Creation Workflow

The business profile creation process follows these steps:

1. User registers and logs into ClickNGo.
2. User opens the business creation form.
3. User enters company information.
4. User completes the six form sections.
5. The frontend validates the form information.
6. Business information is sent to the backend.
7. Backend authentication and validation are performed.
8. Mongoose saves the business profile in MongoDB.
9. The user can select a website template and pricing plan.
10. The user proceeds to checkout.

## 8. Draft Autosave

ClickNGo supports draft saving to help users avoid losing their business information.

The autosave feature helps preserve entered data while users complete the business form.

Important benefits:

- Reduces the risk of losing entered information.
- Allows users to continue incomplete forms.
- Preserves existing information during updates.
- Improves the user experience.

The frontend and backend work together to save and retrieve draft information.

## 9. Business Profile Ownership

Each business profile belongs to a registered user.

The `userId` reference connects the business profile with its owner.

Ownership verification is important because:

- Users can access their own business profiles.
- Users can update their own website information.
- Users cannot modify another user's business profile.
- Private website management APIs require authentication.

The backend uses JWT authentication and ownership checks to protect business profile operations.

## 10. Website Slug Generation

A slug is a unique, URL-friendly identifier for a published business website.

Example:

```text
https://your-domain.com/site/example-business
```

The backend generates a unique slug for each business website.

Slug generation helps:
- Provide readable public website URLs.
- Avoid duplicate website addresses.
- Identify published websites.
- Retrieve website content using a URL parameter.

A unique database index helps prevent duplicate slugs.

## 11. Pricing Plan Integration

ClickNGo provides four pricing plans.

| Plan | Price |
|---|---:|
| Basic | ₹999 |
| Standard | ₹1,999 |
| Professional | ₹2,999 |
| Premium | ₹3,999 |

The selected plan and its price are associated with the business profile.

The backend determines the authoritative price and verifies the selected plan before checkout.

Plan restrictions are also applied when preparing public website content.

## 12. Payment and Publishing Integration

The BusinessProfile model works together with the OrderPayment model.

| Payment Status | isPaid | isPublished |
|---|---|---|
| Success | true | true |
| Pending | false | false |
| Failed | false | false |

A website becomes publicly available only after successful payment and publishing.

The public website API checks the payment and publishing states before returning website content.

## 13. Business Profile Editing

Users can edit their existing business website information.

Editing supports:
- Updating company information.
- Changing branding details.
- Updating services and portfolio.
- Modifying statistics and reviews.
- Updating contact details.
- Changing website content.

When a published website is updated, the latest saved information is displayed on its public URL.

## 14. Business Profile API Endpoints

The following are representative API operations used by the application. Verify exact paths against the backend route definitions before submission.

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/business-profiles` | Create a business profile |
| GET | `/api/business-profiles/me` | Retrieve the current user's profile |
| PUT | `/api/business-profiles/me` | Update the current user's profile |
| GET | `/api/public/site/:slug` | Retrieve a published public website |

Authenticated operations require a valid JWT where applicable.

## 15. Data Validation

Business profile data is validated before being saved.

Important validation checks include:

- Required company information.
- Valid industry selection.
- Valid contact information.
- Correct data formats.
- Valid pricing plan selection.
- Image upload restrictions.
- Business profile ownership.
- Unique website slug.
- Plan-based feature restrictions.

Zod validates incoming request data, while Mongoose validates database documents.

## 16. Testing

The following test cases should be verified for the BusinessProfile model.

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| BP-01 | Create a business profile | Profile is saved |
| BP-02 | Create profile without required company information | Validation error |
| BP-03 | Save optional fields as empty | Valid optional fields are accepted |
| BP-04 | Save incomplete form as draft | Draft information is preserved |
| BP-05 | Update an existing profile | Changes are saved |
| BP-06 | Access another user's profile | Access is rejected |
| BP-07 | Generate a duplicate business slug | A unique slug is generated |
| BP-08 | Select a valid pricing plan | Correct plan is saved |
| BP-09 | Successful payment | Website is published |
| BP-10 | Pending or failed payment | Website remains unpublished |
| BP-11 | Edit a published website | Updated content appears publicly |
| BP-12 | Open an unpaid website URL | Public access is rejected |

## 17. Security and Data Integrity

ClickNGo applies the following protections:

- JWT-based authentication.
- Business profile ownership verification.
- Backend request validation.
- Unique slug constraints.
- Backend-side pricing verification.
- Payment status verification.
- Protection of unpublished websites.
- Environment-based configuration for sensitive values.

## 18. Conclusion

The BusinessProfile model is the central component for business website creation and management in ClickNGo.

It connects user accounts, company information, industry themes, website templates, pricing plans, payment records, and website publishing.

The model enables users to create and customize professional websites for different industries using a single platform.
