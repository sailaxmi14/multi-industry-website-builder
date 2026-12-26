# ClickNGo - Multi-Industry Website Builder

ClickNGo is a MERN application for small businesses to create, preview, purchase, and publish an industry themed website. An authenticated client saves business information, chooses one of four templates, completes a simulated checkout or an optional Stripe test checkout, and receives a public URL. Published sites can be edited and taken offline or brought back online.

## Problem statement

Small businesses often need a simple web presence but lack the time or budget to build and maintain a site. ClickNGo provides a guided form, ready made industry layouts, plan based templates, and a one time test checkout flow.

## Project objectives

- Let a business owner create and edit a profile without coding.
- Offer templates for Healthcare, IT & Software, Real Estate, and Restaurant businesses.
- Keep checkout prices and publishing decisions on the backend.
- Publish paid sites at unique, shareable slugs.
- Keep account and business data private behind JWT authentication.

Healthcare uses professional blue with white and light-blue surfaces. IT & Software uses a neutral slate and dusty-grey palette; Real Estate keeps its green identity and Restaurant its warm terracotta identity.

## Round 2 assessment alignment

The assessment's end-to-end sequence is implemented: sign up/login, dashboard, business form with media and map fields, four industry themes and four price tiers, test checkout, a `/site/:slug` public link, and later edits that appear on the published site. Backend tests cover duplicate account emails, unique website slugs for duplicate business names, unpaid website access, and empty or omitted optional business fields.

The brief's theming/tiers and code/database quality areas are addressed by shared theme rendering, Mongoose models, server-side validation, ownership checks, and automated tests. Responsive dashboard styles and reusable React components address the UI portion. Production deployment URLs and team member identities are not configured in this project. Browser-based visual checks and a deployed demonstration were not run during this verification.

| Assessment area | Status | Evidence / limitation |
|---|---|---|
| Required features and end-to-end scope | Completed | Registration through paid publishing, public rendering, editing, image upload, map/contact fields, Billing, and Settings exist in source. |
| Technology stack | Completed | React/Vite, Node/Express, MongoDB/Mongoose, JWT, Cloudinary, and optional Stripe SDK are present. |
| Database design | Completed | User, business profile, template, theme, and payment models exist; legacy visit data is retained. |
| Authentication | Completed | JWT protected routes, hashed passwords, owner checks, and server-side token-version invalidation after password changes are implemented. |
| Business form and templates | Completed | Draft autosave, validation, four industries, and four tier layouts are implemented. |
| Pricing plans | Completed | Backend defines Basic 999, Standard 1,999, Professional 2,999, and Premium 3,999 INR. |
| Payment method and workflow | Completed | The default mock checkout persists successful, pending, and failed attempts; only successful payment publishes. Optional Stripe Test Mode remains separate and no live processing is enabled. |
| Website publishing | Completed | Verified checkout publishes atomically with a unique slug; public access requires paid and published state. |
| Deployment | Partially completed | Frontend route fallback is configured; no deployed backend/frontend URLs or deployment verification are present. |
| UI and team collaboration | Partially completed | Responsive layouts and reusable components exist; the repository does not identify team members or document their contributions. |
| Testing | Partially completed | Backend tests, lint, build, and syntax checks pass. No live database/gateway or browser viewport test was run. |

## Main features

- Registration, login, JWT protected dashboard, profile name update, and password change.
- Business profile creation and editing, with autosaved drafts in MongoDB.
- Business logo and image uploads through Cloudinary.
- Four industry themes, four template tiers, responsive previews, and saved color, font, corner, and banner choices.
- Simulated test checkout; optional Stripe Checkout in test mode.
- User scoped payment history and receipts in Billing.
- Account profile and password controls in Settings, plus a Help Centre with links to the relevant dashboard pages.
- Published public websites with contact details, phone, email, address, opening hours, social links, FAQs, and map embed when supplied.
- Paid sites can be switched offline and online without another payment.

Enquiries and visitor analytics are not active features. A legacy `SiteVisit` model remains for cleanup of older records. There is no supported plan upgrade flow after a site has been paid for.

## Technologies and why

| Technology | Use |
|---|---|
| React 19 and Vite | Component based frontend and local development/production bundling. |
| React Router | Public, authenticated dashboard, and published site routes. |
| Axios | API requests with a shared JWT authorization interceptor. |
| Bootstrap CSS plus project CSS | Responsive layout foundations and custom dashboard/site styling. |
| React Icons | Interface and theme icons. |
| Node.js and Express 5 | JSON API and middleware. |
| MongoDB and Mongoose | Persistent users, business profiles, themes, templates, and orders. Checkout uses MongoDB transactions. |
| JWT and bcryptjs | Signed authentication tokens and password hashing. |
| Zod | Request and form payload validation on the backend. |
| Cloudinary and Multer | Image upload handling and hosted image URLs. |
| Stripe Node SDK | Optional Stripe Checkout integration, restricted to test secret keys. |
| Node test runner and Supertest | Backend unit and route tests. |

## System architecture

```text
React + Vite frontend
  â”œâ”€ public pages, dashboard, business form, checkout, previews
  â””â”€ Axios requests with Authorization: Bearer <JWT>
          â”‚
          â–¼
Express API
  â”œâ”€ validation, authentication, ownership checks, pricing, publishing
  â”œâ”€ MongoDB transaction for payment record + website publish
  â””â”€ Cloudinary uploads / optional Stripe test checkout and webhook
          â”‚
          â–¼
MongoDB (Mongoose models)
```

The project is split into `frontend/` and `backend/`. No production deployment URL is configured in the environment or tracked project files, so deployment addresses are not listed here.

## Frontend structure

- `frontend/src/pages/` â€” public pages, dashboard pages, and `public/PublicWebsite.jsx`.
- `frontend/src/components/dashboard/` â€” dashboard layout, navigation, cards, receipts, and modals.
- `frontend/src/components/business/` â€” business form sections and inputs.
- `frontend/src/components/checkout/` â€” plan selection, payment UI, and result states.
- `frontend/src/components/design/` â€” theme editor and theme choices.
- `frontend/src/components/templates/` â€” template previews and shared public site sections.
- `frontend/src/assets/styles/` â€” dashboard, marketing, and industry template stylesheets.
- `frontend/src/context/` â€” authentication state.
- `frontend/src/hooks/` â€” cached API resources, checkout, theme, and responsive behavior.
- `frontend/src/services/` â€” API, website, upload, dashboard, public site, and payment calls.
- `frontend/src/data/` â€” industry themes, plan display data, and sample sites.

## Backend structure

- `backend/app.js`, `backend/server.js` â€” Express middleware, mounted API routes, and server startup.
- `backend/routes/` â€” route definitions, including auth, website, orders, uploads, themes, and pricing.
- `backend/controllers/` â€” request handling and domain operations.
- `backend/models/` â€” Mongoose schemas.
- `backend/services/publishWebsite.js` â€” atomic payment record and website publishing operation.
- `backend/middleware/` â€” JWT protection, rate limits, and uploads.
- `backend/validators/` â€” Zod input schemas.
- `backend/config/` â€” database, Stripe, Cloudinary, and server side pricing configuration.
- `backend/utils/` â€” slug generation, URL handling, response mapping, and payment source helpers.
- `backend/tests/` â€” backend tests using mocks and Supertest.
- `backend/scripts/` â€” seed, index, backup, and maintenance scripts. Review a script before running it against a real database.

## MongoDB design

Mongoose uses these collections (default pluralized model names):

| Model / collection | Purpose and important fields |
|---|---|
| `User` / `users` | `name`, unique `email`, bcrypt `password`, timestamps. |
| `BusinessProfile` / `businessprofiles` | Owner `userId`, draft data, business/contact/theme content, unique sparse `slug`, `selectedPlan`, `price`, `isPaid`, and `isPublished`. |
| `Template` / `templates` | Tier name, price, and included features. |
| `IndustryTheme` / `industrythemes` | Industry colors, banner, layout, fonts, and icons. |
| `OrderPayment` / `orderpayments` | User and business profile IDs, plan, server selected amount, status, unique sparse transaction ID, and timestamps. |
| `SiteVisit` / `sitevisits` | Legacy visit records retained in existing databases; visitor analytics routes are not mounted. |

Payment history remains after a website is deleted. The application does not run destructive database cleanup as part of startup.

## Authentication and JWT

Registration validates the name, email, and password, hashes the password with bcrypt, and stores a user. Login verifies the hash and returns a JWT. The frontend keeps the token in local storage and attaches it as `Authorization: Bearer <token>`. `protect` middleware verifies the token and sets `req.user.userId`. Profile, website, upload, pricing, theme, and order routes use this authenticated identity; controllers scope reads and writes to the owner.

## Business profile and autosave

The business form saves partial draft payloads through the authenticated `/api/business-profiles/draft` endpoints. Draft updates merge the submitted fields with existing draft data. On completion, a validated profile is created and the draft is cleared/converted as supported by the flow. Website edits use the authenticated `/api/website/:id` routes. Ownership and protected payment/publication fields are checked on the backend.

## Industry themes and pricing

The four industries are Healthcare, IT & Software, Real Estate, and Restaurant. Themes share layout code but use industry specific colors, typography, imagery, and section treatments. Theme generation is shared by template preview and published site rendering. Updated Restaurant and IT defaults are in the frontend fallback and backend seed script. Run `npm.cmd run seed` from `backend/` to upsert them into an existing database; this does not delete business profiles or payment records.

| Plan | Price (INR) |
|---|---:|
| Basic | INR 999 |
| Standard | INR 1,999 |
| Professional | INR 2,999 |
| Premium | INR 3,999 |

Backend prices are defined in `backend/config/pricing.js`; the client does not determine the amount charged. A paid site cannot currently change tiers through a supported upgrade endpoint.

## Payment method and verification

The default active checkout is a simulated test payment. It does not contact a payment gateway or charge real money. Stripe Checkout can be offered when the backend is configured with a Stripe **test** secret key. The backend config rejects non-test secret keys. The project does not integrate Razorpay.

The old `paymentController.js` and `paymentRoutes.js` files define a separate mock flow, but `backend/app.js` does not mount `paymentRoutes.js`. The frontend calls the mounted `/api/orders` endpoints, so the active simulated flow is `orderController.checkout` with `services/publishWebsite.js`.

### Simulated checkout

1. The user saves a business profile and chooses a plan.
2. The frontend submits the business profile ID and plan name to `POST /api/orders/checkout`.
3. The backend validates the request, finds the amount in its pricing table, and checks profile ownership.
4. `publishWebsite` creates a unique transaction reference and, inside a MongoDB transaction, marks the website paid and published and saves an `OrderPayment` record.
5. The response includes the public URL. Duplicate payment attempts for an already paid profile are rejected.

The checkout modal defaults to a successful simulated outcome. For assessment testing, it can also record a `Pending` or `Failed` attempt. Those responses are saved to Billing and leave the website unpaid and unpublished. A later successful mock checkout can still complete the purchase. No card details are sent to the backend for the mock flow.

### Optional Stripe test checkout

`GET /api/orders/methods` tells the client if Stripe is configured. The backend creates a Stripe Checkout session using server side plan pricing and stores the owner/profile/plan metadata in the session. On return, the client sends the session ID to the backend. The backend retrieves the session from Stripe, verifies the authenticated user, `payment_status`, currency, and exact expected amount before publishing. The optional webhook uses Stripe signature verification and the raw request body. No live keys or real payment processing are supported.

## Billing and Settings

Billing fetches the authenticated user's order records from `GET /api/orders`, including stored `paid`/`Success`, `Pending`, and `Failed` records. It displays plan, amount, status, date, and transaction reference; receipts are offered for completed payments. Current paid plans are read from the authenticated website list. Settings uses `GET/PATCH /api/auth/profile` for the account name and `PUT /api/auth/password` for password changes. Email is read-only. Contact details are part of each business website profile, not the user account. No account preference or email change endpoint exists.

## Publishing and public websites

`publishWebsite` checks the profile owner and generates a unique slug. The payment record and paid/published website update are saved atomically. Slugs are retained when an existing paid site is edited or taken offline. `GET /api/public/site/:slug` serves only a published, paid site; unpaid or offline sites are not publicly returned. The frontend route `/site/:slug` renders the shared templates with the saved business information and theme.

## API endpoints

All `/api` paths below are mounted by `backend/app.js`. â€œProtectedâ€ means a valid JWT is required. The Stripe webhook is unauthenticated at the app layer and requires a valid Stripe signature.

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | Health response. |
| POST | `/api/auth/register` | Public | Register. |
| POST | `/api/auth/login` | Public | Login and receive JWT. |
| GET | `/api/auth/me` | Protected | Check current JWT. |
| GET | `/api/auth/profile` | Protected | Get account profile. |
| PATCH | `/api/auth/profile` | Protected | Change account name. |
| PUT | `/api/auth/password` | Protected | Change password. |
| POST, PUT | `/api/business-profiles/draft` | Protected | Create/update autosaved draft. |
| GET, DELETE | `/api/business-profiles/draft` | Protected | Read/delete current draft. |
| POST | `/api/business-profiles` | Protected | Create business profile. |
| GET, PUT | `/api/business-profiles/me` | Protected | Read/update current profile. |
| POST | `/api/website` | Protected | Create a website profile. |
| GET | `/api/website` | Protected | List owned websites. |
| GET, PUT, DELETE | `/api/website/:id` | Protected | Read, edit, or delete an owned website. |
| PATCH | `/api/website/:id/visibility` | Protected | Set paid website online/offline. |
| POST | `/api/upload` | Protected | Upload business images. |
| GET | `/api/themes` | Protected | List themes. |
| GET | `/api/themes/:industry` | Protected | Read one theme. |
| GET | `/api/pricing` | Protected | List plans. |
| GET | `/api/pricing/:planName` | Protected | Read one plan. |
| POST | `/api/orders/checkout` | Protected | Simulated test checkout and publish. |
| GET | `/api/orders` | Protected | List the authenticated user's payment records. |
| GET | `/api/orders/website/:businessProfileId` | Protected | Get paid website payment details. |
| GET | `/api/orders/methods` | Protected | Check optional Stripe availability. |
| POST | `/api/orders/stripe/session` | Protected | Create Stripe test Checkout session. |
| POST | `/api/orders/stripe/confirm` | Protected | Verify Stripe session and publish. |
| POST | `/api/orders/stripe/webhook` | Stripe signature | Process Stripe payment events. |
| GET | `/api/public/site/:slug` | Public | Fetch a published site by slug. |

## Environment and local setup

Use Node.js 22.13 or newer and a MongoDB deployment that supports transactions (for local development, use a replica set). Cloudinary credentials are needed for hosted image uploads. Stripe variables are optional and must be test credentials.

### Backend (PowerShell)

```powershell
cd .\backend
npm.cmd install
if (-not (Test-Path .env)) {
  Copy-Item .env.example .env
} else {
  Write-Host "Keeping existing .env unchanged."
}
```

Set your own private values in `backend/.env`; never copy credentials from a shared working folder. Variable names are `PORT`, `NODE_ENV`, `CLIENT_URL`, `MONGO_URI`, `DB_NAME`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `STRIPE_SECRET_KEY`, and `STRIPE_WEBHOOK_SECRET`. Cloudinary values are needed for hosted uploads. Stripe values are optional and must be test-mode only. Use an isolated transaction-capable database. The seed and index commands write to their configured database.

Seed theme and plan records when setting up a fresh database, then run the API:

```powershell
npm.cmd run seed
npm.cmd run dev
```

The backend scripts are `npm.cmd start`, `npm.cmd run dev`, `npm.cmd run seed`, `npm.cmd run indexes`, and `npm.cmd test`.

### Frontend (second PowerShell terminal)

```powershell
cd .\frontend
npm.cmd install
if (-not (Test-Path .env)) {
  Copy-Item .env.example .env
} else {
  Write-Host "Keeping existing .env unchanged."
}
npm.cmd run dev
```

`VITE_API_BASE_URL` defaults to `http://localhost:5000/api`. Open `http://localhost:5173`. Frontend scripts include `npm.cmd test`, `npm.cmd run lint`, and `npm.cmd run build`.

Never commit `.env` files or paste secret values into issues or documentation. This working tree contains local `.env` files and `backend/backups`; keep them private and exclude them from any public archive. Use `.env.example` names to configure your own isolated environment. The examples contain local defaults and placeholders only.

## Deployment preparation

No deployment has been performed and no production URLs are known. `render.yaml` prepares the backend as a Render web service with `GET /api/health` as its health check. `frontend/firebase.json` builds Firebase Hosting from `frontend/dist` and rewrites SPA routes to `index.html`. Both configurations require the project owner's provider accounts and private settings.

1. Create a MongoDB Atlas database with transaction support, a database user, and network access limited to the selected hosting provider. Set `MONGO_URI` and `DB_NAME` in Render's private environment settings. Do not copy values from local environment files.
2. Create a Render Blueprint from the project root and review `render.yaml`. Set `CLIENT_URL` to the exact Firebase Hosting origin. Set `JWT_SECRET` and the Cloudinary values in Render's private environment settings. Stripe variables are optional and must contain test credentials only. `autoDeploy` is disabled in the manifest.
3. Build the frontend with the actual Render API URL in the build environment. From `frontend/`, set `VITE_API_BASE_URL` to `https://<your-render-service>.onrender.com/api`, then run `npm.cmd run build`. The placeholder must be replaced by the real service URL before a production build.
4. From `frontend/`, select the real Firebase project with `firebase use --add` and deploy with `firebase deploy --only hosting`. A Firebase project ID and hosting authorization must be supplied by the project owner; neither is stored here.
5. Verify the Render `/api/health` endpoint, register/login, CORS from the Firebase origin, simulated checkout, a paid public website, and direct refresh of `/site/:slug`. Add URLs to this README only after those checks.

`VITE_API_BASE_URL`, `CLIENT_URL`, `MONGO_URI`, `DB_NAME`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` are documented in the `.env.example` files. `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` are optional Test Mode settings. No live payment credentials are supported.
## Verification results

Latest source checks: **566 backend tests passed**, **13 frontend tests passed**, frontend ESLint passed, the Vite production build passed, and backend JavaScript syntax checks passed. `npm audit --audit-level=high` reported zero vulnerabilities for both packages. Tests use mocks; no live MongoDB, Stripe gateway, deployed API, or browser/device interaction test was run. No verified production URLs or collaborator history are available.

## Security considerations

- Passwords are hashed; responses do not return stored hashes. Password changes invalidate existing sessions and return a replacement token to the current device.
- Protected routes derive identity from the JWT, check the current token version against the account, and scope profile/website/payment queries to the authenticated owner.
- Plan amounts are selected server side; clients cannot submit an amount or publication flag as authority.
- Stripe results are retrieved/verified server side and webhook events require Stripe signatures.
- Stripe accepts test secret keys only. The simulated checkout does not process money.
- Helmet, configured CORS, request validation, and rate limits protect the API surface.
- Keep environment secrets out of version control and use HTTPS in production.

## Limitations and future improvements

- No supported paid plan upgrade/change flow.
- Actual Stripe Test Mode, live database behavior, deployment, and desktop/tablet/mobile browser interactions still need owner-controlled manual verification.
- User accounts support name and password changes only; email and user contact preferences are not editable.
- Production deployment URLs and team member names/roles have not been verified or supplied.
- Browser automation, accessibility audit, and real configured Stripe sandbox integration checks should be added to release verification.

## Team collaboration and contributions

The repository does not identify individual team members, so no names or role assignments are asserted here. Contributors should use a branch, keep changes focused, update tests and this documentation when behavior or routes change, and run backend tests plus frontend lint/build before submitting a change. Do not include credentials, customer data, or destructive database operations in a contribution.


