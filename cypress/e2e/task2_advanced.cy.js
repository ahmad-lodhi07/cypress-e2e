describe("Task 2 — Assertions, Aliases, Custom Commands & Hooks (SauceDemo)", () => {
  // beforeEach Hook: visits baseUrl before every test so cy.visit() is not repeated
  beforeEach(() => {
    cy.visit("/");
  });

  // --- Assertion Practice (3 distinct assertion types on 3 different elements) ---

  it("Assertion 1 (be.visible): Login button is visible on the login page", () => {
    cy.get("#login-button").should("be.visible");
  });

  it("Assertion 2 (have.text): Login header displays Swag Labs", () => {
    cy.get(".login_logo").should("have.text", "Swag Labs");
  });

  it("Assertion 3 (have.attr): Username input has placeholder attribute 'Username'", () => {
    cy.get("#user-name").should("have.attr", "placeholder", "Username");
  });

  // --- Negative Assertion ---

  it("Negative Assertion (not.exist): Error banner does not exist before login attempt", () => {
    cy.get('[data-test="error"]').should("not.exist");
  });

  // --- Alias Practice ---

  it("Alias Practice: Save username input as alias and interact with it via @myAlias", () => {
    cy.get("#user-name").as("usernameInput");
    cy.get("@usernameInput").type("standard_user");
    cy.get("@usernameInput").should("have.value", "standard_user");
  });

  // --- Custom Command ---

  it("Custom Command: Use cy.login() to sign in and verify Products page", () => {
    cy.login("standard_user", "secret_sauce");
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
  });
});
