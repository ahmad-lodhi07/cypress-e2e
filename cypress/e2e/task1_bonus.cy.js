describe("Task 1 Bonus — Extra Practice Tests (SauceDemo)", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.login("standard_user", "secret_sauce");
  });

  it("Bonus 1: Product image, button, and text visibility using cy.contains()", () => {
    cy.get(".inventory_item_img img").first().should("be.visible");
    cy.contains("button", "Add to cart").should("be.visible");
    cy.contains("Sauce Labs Backpack").should("be.visible");
  });

  it("Bonus 2: Select Price (low to high) from sort dropdown and verify product order + cy.screenshot()", () => {
    cy.get('[data-test="product-sort-container"]').select("lohi");
    cy.get(".inventory_item_price").first().should("have.text", "$7.99");
    cy.screenshot("saucedemo-sorted-products");
  });

  it("Bonus 3: Log out via menu and assert login page is shown again", () => {
    cy.get("#react-burger-menu-btn").click();
    cy.get("#logout_sidebar_link").should("be.visible").click();

    cy.get("#login-button").should("be.visible");
    cy.url().should("eq", `${Cypress.config("baseUrl")}/`);
  });
});
