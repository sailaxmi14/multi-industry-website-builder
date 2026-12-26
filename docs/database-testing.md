# Database Testing Documentation

## 1. Overview

Database testing is performed to verify that the ClickNGo application can store, retrieve, update, and manage data correctly using MongoDB Atlas and Mongoose.

The purpose of database testing is to ensure:
- Data is stored correctly in MongoDB.
- Database relationships are maintained.
- Required fields are validated.
- Duplicate records are handled properly.
- Users can access only their own business data.
- Payment and website publication information remain consistent.

## 2. Database Technology

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud-based NoSQL database |
| Mongoose | Object Data Modeling (ODM) library |
| Node.js | Runs backend database operations |
| Express.js | Handles API requests that interact with the database |

MongoDB stores application information in collections, and each collection contains documents.

Mongoose models define the structure, validation rules, and relationships used by the backend.

## 3. Collections Tested

The following application collections should be checked. Actual collection names depend on the Mongoose model configuration.

| Collection / Model | Testing Purpose |
|---|---|
| Users | Registration, login-related user data, and duplicate email validation |
| Business Profiles | Business information creation, retrieval, and updates |
| Payments / Orders | Payment records, amounts, and payment statuses |
| Templates | Availability of the four website templates |
| Industry Themes | Availability of the four industry themes |

## 4. Database Connection Testing

The database connection is tested to confirm that the backend can connect to MongoDB Atlas successfully.

**Validation steps:**
1. Configure the MongoDB connection string in the backend environment file.
2. Start the backend server.
3. Check the server terminal for the database connection message.
4. Verify that the application can perform database operations.
5. Confirm that the backend handles connection failures appropriately.

**Expected result:** The backend should connect to MongoDB Atlas and perform database operations without connection errors.

## 5. Database Validation Test Cases

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| DB-01 | Connect backend to MongoDB Atlas | Database connection succeeds |
| DB-02 | Register a new user | User record is created |
| DB-03 | Register using an existing email | Duplicate registration is rejected |
| DB-04 | Store user password | Password is stored as a hash, not plain text |
| DB-05 | Create a business profile | Business profile is saved successfully |
| DB-06 | Retrieve a user's business profile | Correct profile is returned |
| DB-07 | Update business information | Existing profile is updated |
| DB-08 | Access another user's business profile | Unauthorized access is rejected |
| DB-09 | Store a successful payment | Payment record is saved with Success status |
| DB-10 | Store a pending payment | Payment record is saved with Pending status |
| DB-11 | Store a failed payment | Payment record is saved with Failed status |
| DB-12 | Check website publication after successful payment | Website payment and publication fields are updated correctly |
| DB-13 | Check publication after failed payment | Website remains unpublished |
| DB-14 | Retrieve industry themes | Four industry themes are available |
| DB-15 | Retrieve website templates | Four website templates are available |
| DB-16 | Update a published business profile | Updated data is saved correctly |

## 6. Data Integrity Testing

Data integrity testing verifies that stored information remains accurate and consistent.

The following checks are important:

- Required user fields should not be empty.
- Email addresses should follow the expected format.
- Passwords should be securely hashed.
- Business profiles should be associated with valid users.
- Business profile ownership should be checked before updates.
- Website slugs should be unique.
- Payment records should reference the correct user and business profile.
- Payment amounts should match the selected plan's backend price.
- Only successful payments should allow website publication.

## 7. Relationship Testing

The application uses references between MongoDB documents.

Important relationships include:

1. A user can own one or more business profiles, depending on the application rules.
2. A business profile belongs to its respective user.
3. A payment record is associated with the user and the relevant business profile.
4. A business profile uses an available industry theme and website template.

Testing should confirm that these references point to valid records and that users cannot access records belonging to other users.

## 8. Seed Data Testing

Seed data is used to insert predefined industry themes and website templates into MongoDB.

The application contains four supported industries:

- Healthcare
- IT & Software
- Real Estate
- Restaurant

The seed data should provide four corresponding website templates and the four pricing plans:

- Basic – ₹999
- Standard – ₹1,999
- Professional – ₹2,999
- Premium – ₹3,999

**Validation steps:**
1. Run the project's database seed command.
2. Open MongoDB Atlas.
3. Check the relevant collections.
4. Verify that all expected records are available.
5. Run the seed command again and check whether duplicate records are handled correctly.

Use the actual seed command defined in `package.json`.

## 9. Error Handling Testing

The database layer should handle common errors properly.

| Scenario | Expected Behaviour |
|---|---|
| MongoDB connection failure | Backend reports the connection error |
| Invalid document data | Validation error is returned |
| Duplicate unique field | Duplicate record is rejected |
| Invalid document ID | Invalid request is handled safely |
| Missing referenced user | Operation is rejected |
| Database operation failure | Appropriate error response is returned |

Error responses should not expose database credentials, connection strings, or sensitive internal information.

## 10. Testing Tools

The following tools can be used during database testing:

- **MongoDB Atlas:** To inspect database collections and stored documents.
- **MongoDB Compass:** To view and manage MongoDB documents through a graphical interface.
- **Postman:** To test backend API requests and responses.
- **Mongoose:** To validate schemas and perform database operations.
- **Backend automated tests:** To verify database-related application behaviour.

## 11. Test Results

Record the actual execution results in this table after running the tests.

| Test Category | Status |
|---|---|
| MongoDB connection | Update after testing |
| User data validation | Update after testing |
| Business profile operations | Update after testing |
| Payment data validation | Update after testing |
| Template and theme seed data | Update after testing |
| Data relationships | Update after testing |
| Database error handling | Update after testing |

**Note:** Do not mark a test as Passed until it has been executed and verified.

## 12. Conclusion

Database testing helps ensure that ClickNGo stores and manages application data accurately and securely. It verifies database connectivity, schema validation, data relationships, payment records, business profile operations, and seed data.

These tests help maintain data consistency and support the reliable operation of the Multi-Industry Website Builder.
