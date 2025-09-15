describe("Kinde full browser flow using email and password", () => {
    it("navigates through login", () => {
      // 1) Open your app (same as a real user)
      cy.visit(Cypress.env("APP_URL"));

      // 2) Click the Sign in button that redirects to Kinde hosted login
      //    Adjust this selector to match your button text.
      cy.contains(/sign in/i, { timeout: 10000 }).click();

      // 3) Interact with the Kinde hosted page on a different origin
      cy.origin(Cypress.env("KINDE_DOMAIN"), () => {
        // Email screen
        cy.get('input[name="p_email_username"], input[name="p_email"], input[name="p_username"]', { timeout: 10000 })
          .clear()
          .type(Cypress.env("TEST_EMAIL"), { log: true });

        cy.contains(/next/i).click();

        // Password screen
        cy.get('input[name="p_password"]', { timeout: 10000 })
          .clear()
          .type(Cypress.env("TEST_PASSWORD"), { log: true });

        cy.contains(/sign in|log in|continue/i, { timeout: 10000 }).click();
      });
    });
});