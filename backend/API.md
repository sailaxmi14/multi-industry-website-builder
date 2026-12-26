# API reference

All paths start with `/api`. Requests and answers are JSON, except the image
upload, which is a form.

- **Login** in the Access column means the request needs the header
  `Authorization: Bearer <token>`. The token comes from `POST /auth/login`.
- **Owner** means a login is needed and the record must belong to that user.
  Records of other users answer `404`.
- Every answer has `success`. Errors also have `message`, and invalid forms
  have `errors: [{ field, message }]`.

## Endpoints

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/health` | Public | Check that the server is running |
| POST | `/auth/register` | Public | Create an account: `name`, `email`, `password` |
| POST | `/auth/login` | Public | Log in and get a token |
| GET | `/auth/me` | Login | Check the token |
| GET | `/auth/profile` | Login | Name, email and join date |
| PATCH | `/auth/profile` | Login | Change the `name` |
| PUT | `/auth/password` | Login | Change the password: `currentPassword`, `newPassword` |
| POST | `/website` | Login | Save a new business (unpaid and not published) |
| GET | `/website` | Login | All websites of the user |
| GET | `/website/:id` | Owner | One website |
| PUT | `/website/:id` | Owner | Change the business details, or only the `design` |
| PATCH | `/website/:id/visibility` | Owner | Take a paid website offline or put it back online: `isPublished` |
| DELETE | `/website/:id` | Owner | Delete a website and legacy visit records. The payment record stays |
| POST | `/business-profiles/draft` | Login | Create or update the authenticated user's incomplete business form draft: `draftData` |
| GET | `/business-profiles/draft` | Login | Restore the authenticated user's saved business form draft |
| PUT | `/business-profiles/draft` | Login | Update the authenticated user's draft without requiring a complete form |
| DELETE | `/business-profiles/draft` | Login | Clear the authenticated user's draft |
| POST | `/upload` | Login | Upload `logo`, `founderPhoto` and up to 5 `gallery` images (JPG, PNG or WebP, 5 MB each) |
| GET | `/themes` | Login | The four industry themes |
| GET | `/themes/:industry` | Login | One industry theme |
| GET | `/pricing` | Login | The four plans |
| GET | `/pricing/:planName` | Login | One plan |
| POST | `/orders/checkout` | Owner | Simulated payment that publishes the website: `businessProfileId`, `planName` |
| GET | `/orders/methods` | Login | `stripe: true` when Stripe is set up, otherwise only the simulated payment works |
| POST | `/orders/stripe/session` | Owner | Open a Stripe test payment: `businessProfileId`, `planName`. Answers with the `url` of the payment page |
| POST | `/orders/stripe/confirm` | Owner | After the payment: `sessionId`. Publishes the website, with the same `payment` and `website` as `/orders/checkout` |
| POST | `/orders/stripe/webhook` | Stripe | Called by Stripe after a payment. Needs a valid `Stripe-Signature` header |
| GET | `/orders` | Login | All payments of the user, newest first |
| GET | `/orders/website/:businessProfileId` | Owner | The payment of one website |
| GET | `/public/site/:slug` | Public | A published website with its theme. Only the content of the purchased plan is sent |

## Good to know

- **No real money.** A payment is either simulated or made with Stripe in test
  mode. Live Stripe keys are refused. Card details are typed only on the page
  of Stripe, never here. Every `payment` has a `provider`, `simulated` or
  `stripe`, and `simulated` is `true` or `false`.
- **Stripe is optional.** It needs `STRIPE_SECRET_KEY` (`sk_test_...`). Without
  it the Stripe endpoints answer `503`.
- **After a Stripe payment** the buyer returns to
  `/templates?id=<website>&session_id=<session>`, and the page sends this
  `session_id` to `/orders/stripe/confirm`. Sending it again is safe. After
  "back" the address ends with `&payment=cancelled`.
- **Answers of `/orders/stripe/confirm`:** `402` not paid yet, `400` wrong
  amount, `404` not a payment of this user, `409` the website was already paid
  with another payment, `502` Stripe failed.
- **The webhook** publishes the website even when the buyer closes the tab
  after paying. It needs `STRIPE_WEBHOOK_SECRET` and the events
  `checkout.session.completed` and `checkout.session.async_payment_succeeded`.
- **Design.** A website can have its own look: `design` with `primaryColor` and
  `accentColor` (such as `#1976D2`), `font` (`modern`, `friendly`, `elegant`,
  `classic` or `strong`), `corners` (`sharp`, `soft` or `round`) and
  `bannerImageUrl`. Every field is optional, and a missing one keeps the look of
  the industry. Saving a `design` replaces the old one; `null` or `{}` removes
  it. Changing the industry without sending a `design` removes it too.
- **A new password does not end other sessions.** A token that was given out
  before stays valid until it expires (one day by default).

## Limits

Counted per internet address, for 15 minutes. After that the answer is `429`.

| Request | Limit |
| --- | --- |
| Register | 10 |
| Log in | 15 failed |
| Change password | 10 failed |
| Upload images | 30 |
| Checkout, simulated and Stripe together | 10 |
| Confirm a Stripe payment | 30 |

## Collections

| Collection | Contents |
| --- | --- |
| `users` | Accounts, with hashed passwords |
| `businessprofiles` | Websites and incomplete business form drafts, associated with their user |
| `industrythemes` | Colours, font and banner of the four industries |
| `templates` | The four price tiers |
| `orderpayments` | Simulated and Stripe test payments |
| `sitevisits` | Legacy visit counts retained for cleanup when a website is deleted; no longer updated |

Starting the server does not create collections. Existing database collections
and records are not dropped or changed by this source cleanup.

`npm run indexes` is optional. It adds the website draft uniqueness constraint
and the legacy visit cleanup index. It writes to the database in `.env`, so
only the owner of the database should run it.
