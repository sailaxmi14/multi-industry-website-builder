# ClickNGo – User Model Documentation

## 1. Introduction

The User model is an important part of the ClickNGo Multi-Industry Website Builder application.

It manages user registration, login, authentication, and profile information. Every registered user can securely access the dashboard, create business profiles, customize websites, select pricing plans, and manage payment history.

The User model is implemented using Mongoose and stores user information in MongoDB.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | API development |
| MongoDB | User data storage |
| Mongoose | User schema and database operations |
| bcryptjs | Password hashing |
| JSON Web Token (JWT) | Authentication |
| Zod | Request validation |

## 3. User Model Overview

- **Model Name:** User
- **Collection Name:** users
- **Database:** MongoDB
- **ODM:** Mongoose

The User model defines the structure of user account information stored in the database.

## 4. User Schema

The User schema stores the basic information required for authentication and account management.

| Field | Data Type | Description |
|---|---|---|
| name | String | Stores the user's full name |
| email | String | Stores the user's email address |
| password | String | Stores the hashed password |
| createdAt | Date | Stores account creation time |
| updatedAt | Date | Stores the last update time |

The schema uses timestamps to automatically maintain creation and modification dates.

**Note:** The exact field names and additional fields should match the actual `User.js` model in the backend.

## 5. User Registration

Registration allows new users to create an account on ClickNGo.

### Registration Workflow

1. The user opens the registration page.
2. The user enters their name, email, and password.
3. The frontend sends the information to the backend.
4. Express receives the registration request.
5. The backend validates the submitted information.
6. The password is hashed using bcryptjs.
7. The new user record is saved in MongoDB.
8. The backend returns a successful registration response.

### Registration API

```http
POST /api/auth/register
```

Example request:

```json
{
  "name": "Anitha",
  "email": "anitha@example.com",
  "password": "ExamplePassword123"
}
```

The example credentials are illustrative only.

## 6. Password Hashing

ClickNGo uses bcryptjs to protect user passwords.

Passwords are never stored as plain text.

### Password Security Process

1. The user submits a password.
2. The backend generates a secure password hash using bcrypt.
3. The hashed password is stored in MongoDB.
4. During login, bcrypt compares the submitted password with the stored hash.
5. Authentication succeeds only when the comparison is successful.

Password hashing protects user credentials if database records are exposed.

## 7. User Login

Login allows registered users to access their accounts.

### Login Workflow

1. The user enters their email and password.
2. The frontend sends the credentials to the backend.
3. The backend searches for the user by email.
4. bcrypt verifies the submitted password.
5. If the credentials are valid, the backend generates a JWT.
6. The frontend receives the authentication response.
7. The user can access protected dashboard features.

### Login API

```http
POST /api/auth/login
```

Example request:

```json
{
  "email": "anitha@example.com",
  "password": "ExamplePassword123"
}
```

## 8. JWT Authentication

JSON Web Token (JWT) is used to authenticate users and protect private API endpoints.

After successful login, the backend generates a signed token containing the authenticated user's identity.

The frontend sends the token in the Authorization header when accessing protected APIs.

Example:

```http
Authorization: Bearer <JWT_TOKEN>
```

### JWT Authentication Process

1. User logs in successfully.
2. Backend generates a JWT.
3. Frontend receives and stores the token according to the application's session strategy.
4. Frontend sends the token with protected API requests.
5. Authentication middleware verifies the token.
6. If valid, the request proceeds.
7. If invalid or expired, access is rejected.

## 9. Authentication and Authorization

Authentication and authorization are important security features.

| Authentication | Authorization |
|---|---|
| Verifies who the user is | Determines what the user can access |
| Uses email and password | Uses ownership and access checks |
| Generates JWT after successful login | Protects private resources |
| Prevents unauthorized login | Prevents access to another user's data |

For example, a logged-in user can access their own business profiles but cannot modify another user's business profile.

## 10. User API Endpoints

The authentication module provides the following API endpoints.

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Creates a new user account |
| POST | `/api/auth/login` | Authenticates a registered user |
| GET | `/api/auth/me` | Retrieves the current authenticated user |
| GET | `/api/auth/profile` | Retrieves user profile information |
| PATCH | `/api/auth/profile` | Updates user profile information |
| PUT | `/api/auth/password` | Changes the account password |

These endpoints should be verified against the actual backend route definitions before release.

## 11. User Profile Management

Registered users can manage their account information.

Profile management includes:

- Viewing account information.
- Updating the account name.
- Changing the account password.
- Maintaining an authenticated session.
- Accessing their own dashboard.

When a password is changed, the application invalidates older sessions using its token-version validation mechanism.

## 12. User Data Validation

The backend validates user input before saving it to MongoDB.

Important validation rules include:

- Name must satisfy the required input rules.
- Email must be in a valid format.
- Email must be unique.
- Password must satisfy password requirements.
- Duplicate email registration must be rejected.
- Invalid login credentials must not grant access.

Zod is used for request validation, while Mongoose provides database schema validation.

## 13. User Model Security

ClickNGo uses several security practices to protect user information.

1. Passwords are hashed using bcryptjs.
2. JWT protects authenticated API endpoints.
3. Environment variables protect authentication secrets.
4. User ownership is checked before accessing private resources.
5. Invalid credentials are rejected.
6. Password changes invalidate previous sessions.
7. Sensitive password information is not returned in API responses.

## 14. Relationship with Other Models

The User model is connected to other application data.

```text
              USER
                |
                |
        BusinessProfile
                |
                |
           OrderPayment

        User Account
                |
                |
         Authentication
                |
                |
          JWT Session
```

- One user can create multiple business profiles.
- Each business profile belongs to a particular user.
- A user can have multiple payment records.
- JWT authentication identifies the user making an API request.

## 15. Testing

The User model and authentication module should be tested for the following scenarios.

| Test Case | Expected Result |
|---|---|
| Register with valid information | User account is created |
| Register with existing email | Duplicate account is rejected |
| Register with invalid email | Validation error is returned |
| Register with weak password | Password validation is applied |
| Login with correct credentials | Authentication succeeds |
| Login with incorrect password | Authentication fails |
| Login with unknown email | Authentication fails |
| Access protected API without token | Access is rejected |
| Access protected API with valid token | Access is allowed |
| Change password | Password is updated |
| Use an old token after password change | Previous session is rejected |

## 16. Conclusion

The User model provides secure account management for ClickNGo.

It supports user registration, login, password hashing, JWT authentication, profile management, and protected access to business websites.

By using MongoDB, Mongoose, bcryptjs, JWT, and Zod, the application maintains a secure and organized user management system.
