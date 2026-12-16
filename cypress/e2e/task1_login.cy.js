describe("Task 1 — Login Functional Tests (SauceDemo)", () => {
  it("Login Test 1: Valid username and password redirects to Products page", () => {
    cy.visit("/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("be.visible").and("have.text", "Products");
  });

  it("Login Test 2: Incorrect password displays an error message", () => {
    cy.visit("/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("wrong_password");
    cy.get("#login-button").click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Username and password do not match");
  });

  it("Login Test 3: Empty username and password shows validation error", () => {
    cy.visit("/");
    cy.get("#login-button").click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Username is required");
  });
});
