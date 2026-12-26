# Website Publishing API Documentation

## 1. Overview

The Website Publishing API manages the process of
publishing business websites on the ClickNGo platform.

It allows users to access their customized websites
through unique public URLs after successful payment
verification.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs

## 3. Website Publishing Features

- Dynamic website generation
- Unique website URL creation
- Industry-specific template rendering
- Payment-based publishing access
- Public website accessibility
- Business information updates
- Shareable website links

## 4. Publishing Workflow

1. User registers or logs into the application.
2. User enters business information.
3. User selects an industry-specific template.
4. User previews the customized website.
5. User completes the payment process.
6. Backend verifies the payment status.
7. A unique website slug is generated.
8. Publishing information is stored in MongoDB.
9. The user receives a public website URL.
10. Visitors can access the published website.

## 5. Unique URL Generation

A slug is a URL-friendly identifier used to identify
and retrieve a published business website.

### Example

Business Name: City Care Hospital

Generated Slug: city-care-hospital

Example Website Path:

/site/city-care-hospital

### Slug Generation Requirements

- Convert business names into URL-friendly text.
- Replace spaces with hyphens.
- Remove unsupported special characters.
- Ensure uniqueness across published websites.
- Handle duplicate business names.

## 6. Public Website Access

The public website displays business information
using the selected template and industry theme.

Publicly accessible information may include:

- Business name
- Business description
- Contact information
- Business images
- Services
- Business address
- Google Maps location

## 7. Website Editing

Users can update their business information after
publishing their website.

### Update Workflow

1. User logs into the dashboard.
2. User selects the existing business profile.
3. User modifies business information.
4. Updated details are saved in the database.
5. The published website retrieves updated information.
6. Changes are reflected when the website is refreshed.

## 8. Copy and Share Website URL

After successful publishing, users can copy their
website URL and share it with customers through
different communication platforms.

## 9. Error Handling

| Scenario | Expected Behaviour |
|----------|--------------------|
| Invalid website slug | Display website not found |
| Duplicate slug | Generate a unique alternative |
| Unverified payment | Restrict publishing |
| Missing business details | Display validation error |
| Unauthorized modification | Restrict access |
| Database failure | Return appropriate error |

## 10. Security Guidelines

- Verify payment status before publishing.
- Validate website ownership before allowing updates.
- Prevent unauthorized website modifications.
- Validate user-provided business content.
- Exclude sensitive user and payment information
  from public website responses.
- Ensure website slugs remain unique.

## 11. Publishing Testing Checklist

- Verify successful website publishing.
- Verify unique URL generation.
- Verify duplicate business name handling.
- Verify public website accessibility.
- Verify website access without login.
- Verify the copy link functionality.
- Verify updated business information.
- Verify data persistence after page refresh.
- Verify mobile responsiveness.
- Verify restricted publishing for unpaid orders.
- Verify invalid website URL handling.

## 12. Expected Outcome

Users should be able to create, publish, manage
and share their business websites through unique
public URLs without requiring programming knowledge.
