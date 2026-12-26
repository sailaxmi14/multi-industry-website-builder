# Authentication API Documentation

## 1. Overview

The ClickNGo authentication module manages user registration,
login and access to protected application features.

It enables users to securely access their dashboard and
manage their business websites.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs

## 3. User Registration

The registration functionality allows new users to create
an account by providing their personal information.

### Input Fields

- Name
- Email address
- Password

### Validation

- Required fields must be provided.
- Email must follow a valid format.
- Duplicate email addresses should be rejected.
- Passwords must satisfy the application requirements.

## 4. User Login

The login API authenticates registered users using their
email address and password.

### Endpoint

POST /auth/login

### Sample Request Body

{
  "email": "user@example.com",
  "password": "ExamplePassword123"
}

### Login Workflow

1. User enters their email and password.
2. Frontend sends a login request to the backend.
3. Backend validates the submitted credentials.
4. User information is retrieved from MongoDB.
5. The submitted password is verified.
6. Successful authentication allows dashboard access.

## 5. Protected Resources

Authentication is required for accessing private user
features such as:

- User dashboard
- Business information management
- Website customization
- Payment processing
- Website management

## 6. Error Handling

The authentication module should handle the following
scenarios:

| Scenario | Expected Behaviour |
|----------|--------------------|
| Missing credentials | Display validation message |
| Invalid email | Reject invalid input |
| Incorrect password | Display authentication error |
| Duplicate registration | Reject duplicate account |
| Unauthorized access | Restrict protected resources |

## 7. Security Guidelines

- Store passwords using secure password hashing.
- Validate user input before processing requests.
- Protect private API endpoints.
- Store sensitive configuration in environment variables.
- Avoid exposing passwords in API responses.
- Use HTTPS for deployed API communication.

## 8. Authentication Testing Checklist

- Register a new user.
- Attempt duplicate registration.
- Login with valid credentials.
- Login with incorrect credentials.
- Verify protected dashboard access.
- Verify logout functionality.
- Verify unauthorized access restrictions.
