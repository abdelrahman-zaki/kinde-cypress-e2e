# Cypress E2E Tests with Kinde Authentication

This example shows how to run end-to-end (E2E) tests against a Kinde-powered application using Cypress.

It automates a full browser authentication flow with email + password login.

## Prerequisites

Before running the tests, you’ll need:
- A [Kinde](https://app.kinde.com/register) test business with:
  - A single application with Email/Username + Password login enabled
  - At least one email-verified user
- A running app (e.g. [React Starter Kit](https://github.com/kinde-starter-kits/react-starter-kit) or any other SDK locally or hosted).

## Setup

1. Clone this repo and install dependencies:

   ```bash
   npm install
   ```

2. Copy the example environment file and update values:

   ```bash
   cp cypress.env.json.example cypress.env.json
   ```

   Example:

   ```json
   {
     "APP_URL": "http://localhost:3000",
     "KINDE_DOMAIN": "https://your-subdomain.kinde.com",
     "TEST_EMAIL": "test@example.com",
     "TEST_PASSWORD": "SuperSecret123!"
   }
   ```

## Running tests

Open Cypress in interactive mode:

```bash
npm run cy:open
```

Run Cypress in headless mode (CI friendly):

```bash
npm run cy:run
```

## Test flow

The script at ([`cypress/e2e/kinde-login.cy.js`](./cypress/e2e/kinde-login.cy.js)) performs:
- Open your app
- Click the **Sign in** button
  (update the selector to match your app’s button text if needed)
- Enters an email/username → click **Next**
- Enters a password → click **Sign in / Continue**

## Notes

- If your app uses a custom domain, replace the KINDE_DOMAIN with that (e.g. https://auth.example.com).
- Update button/input selectors if your app’s UI differs.