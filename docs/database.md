# ClickNGo – Database Architecture Documentation

## 1. Introduction

ClickNGo is a Multi-Industry Website Builder developed using the MERN stack. The application allows users to create, customize, and publish professional business websites for different industries.

MongoDB is used as the primary database to store user accounts, business profiles, website templates, industry themes, and payment information.

Mongoose is used to define database schemas, validate data, manage relationships, and perform database operations.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud database hosting |
| MongoDB | NoSQL document database |
| Mongoose | Object Data Modeling (ODM) |
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| JWT | User authentication |
| bcryptjs | Password hashing |
| Zod | Request data validation |

## 3. Database Architecture

The application follows a three-layer architecture:

1. **Frontend Layer:** React communicates with the backend through HTTP requests.
2. **Backend Layer:** Express handles API requests, authentication, validation, and business logic.
3. **Database Layer:** MongoDB stores application data, and Mongoose manages database operations.

### Database Architecture Diagram

```text
          USER
           |
           v
    React + Vite Frontend
           |
       Axios / HTTP
           |
           v
    Node.js + Express
           |
     Authentication
      JWT + bcrypt
           |
     Request Validation
           |
           v
       Mongoose ODM
           |
           v
      MongoDB Atlas
           |
   +-------+-------+
   |       |       |
 Users  Business  Payments
        Profiles
           |
     +-----+------+
     |            |
  Templates   Industry Themes
```

## 4. Database Collections

ClickNGo uses the following MongoDB collections.

| Collection | Description |
|---|---|
| users | Stores registered user information and authentication details |
| businessprofiles | Stores business details, website content, and publishing information |
| templates | Stores website template and pricing-plan configurations |
| industrythemes | Stores industry-specific colors and theme configurations |
| orderpayments | Stores payment transactions and checkout status |
| sitevisits | Stores legacy website visit records, if retained in the database |

## 5. Database Models

### 5.1 User Model

The User model stores information about registered users.

Main responsibilities:
- User registration.
- User login.
- Secure password storage.
- User profile management.
- Authentication and authorization.

The email address is unique to prevent duplicate accounts. Passwords are hashed using bcryptjs before storage.

### 5.2 BusinessProfile Model

The BusinessProfile model stores the information required to generate a business website.

It includes information such as:
- Company name and business details.
- Industry selection.
- Company branding.
- Founder information.
- Services and portfolio.
- Business statistics.
- Reviews and testimonials.
- Contact details.
- Selected pricing plan.
- Website slug.
- Payment and publishing status.

Each business profile is associated with its owner.

### 5.3 Template Model

The Template model stores available website templates and pricing information.

ClickNGo supports four industry-specific website templates:

1. Healthcare Professional.
2. Modern IT Company.
3. Real Estate Premium.
4. Restaurant Classic.

It also supports four pricing plans: Basic, Standard, Professional, and Premium.

### 5.4 IndustryTheme Model

The IndustryTheme model stores visual configurations for different business industries.

| Industry | Theme Style |
|---|---|
| Healthcare | Blue |
| IT & Software | Grey / Slate |
| Real Estate | Green |
| Restaurant | Terracotta |

The selected industry determines the website's visual theme.

### 5.5 OrderPayment Model

The OrderPayment model stores payment information.

It includes:
- User reference.
- Business profile reference.
- Selected plan.
- Payment amount.
- Transaction reference.
- Payment status.

The application supports Success, Pending, and Failed simulated payment outcomes.

## 6. Database Relationships

The database uses document references to connect related records.

```text
User
 |
 | One-to-Many
 |
BusinessProfile
 |
 | One-to-Many
 |
OrderPayment

BusinessProfile
 |
 | Selected Plan
 |
Template

BusinessProfile
 |
 | Selected Industry
 |
IndustryTheme
```

- One user can create multiple business profiles.
- Each business profile belongs to one user.
- A business profile can have multiple payment records.
- A business profile uses a selected template and industry theme.

## 7. Data Validation and Integrity

The backend applies validation and integrity checks to maintain reliable data.

Important validations include:

- Unique email addresses.
- Unique website slugs.
- Unique transaction references.
- Required business information.
- Valid pricing plan selection.
- Valid payment status.
- Authenticated user ownership.
- Protection against unauthorized profile updates.

Zod is used to validate API request data, while Mongoose schemas define database-level field validation.

## 8. Payment and Website Publishing

ClickNGo follows a payment-based publishing workflow.

| Payment Status | Website Paid | Website Published |
|---|---|---|
| Success | Yes | Yes |
| Pending | No | No |
| Failed | No | No |

Only successfully paid websites can be published publicly.

Payment records are stored in MongoDB, and successful checkout updates the related business profile.

## 9. Database Indexing

Indexes improve query performance and help maintain data integrity.

The application uses unique indexes for important fields such as:

- User email.
- Website slug.
- Payment transaction reference.

Additional indexes may be used for frequently queried fields such as user references and payment history, depending on the actual model definitions.

## 10. Database Connection

The backend connects to MongoDB using Mongoose.

Database connection details are maintained using environment variables.

Example:

```env
MONGO_URI=your_mongodb_connection_string
DB_NAME=your_database_name
```

The actual connection string must remain private and should never be uploaded to GitHub.

## 11. Database Security

The following practices are used to protect database information:

- Password hashing with bcryptjs.
- JWT-based authentication.
- Protected API routes.
- User ownership verification.
- Environment variables for database credentials.
- Backend-side validation.
- Restricted access to unpublished websites.
- Safe database operations and backups.

## 12. Database Seeding

Seed scripts are used to insert initial application data such as industry themes and templates.

The initial configuration includes:
- Four industry themes.
- Four website templates.
- Four pricing plans.

Seed scripts help maintain consistent initial configuration across development environments.

## 13. Conclusion

MongoDB and Mongoose provide the data storage and management foundation for ClickNGo.

The database architecture supports secure user authentication, business profile management, industry-specific templates, pricing plans, payment history, and website publishing.

This database design helps the application maintain structured, reliable, and scalable data for its multi-industry website-building functionality.
