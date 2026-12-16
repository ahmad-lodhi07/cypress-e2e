describe("Task 1 — Navigation & Form Functional Tests (SauceDemo)", () => {
  it("Navigation Test 1: Clicking shopping cart link opens Your Cart page", () => {
    cy.visit("/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");
    cy.get(".title").should("be.visible").and("have.text", "Your Cart");
  });

  it("Navigation Test 2: Visit Products and Item Detail pages in sequence", () => {
    cy.visit("/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    cy.get(".title").should("have.text", "Products");

    cy.contains(".inventory_item_name", "Sauce Labs Backpack").click();
    cy.url().should("include", "/inventory-item.html");
    cy.get('[data-test="inventory-item-name"]').should("have.text", "Sauce Labs Backpack");
  });

  it("Form Test 1: Fill out checkout form and assert order confirmation", () => {
    cy.visit("/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get(".shopping_cart_link").click();
    cy.get("#checkout").click();

    cy.get("#first-name").type("Ahmad");
    cy.get("#last-name").type("Lodhi");
    cy.get("#postal-code").type("54000");
    cy.get("#continue").click();

    cy.get("#finish").click();
    cy.get(".complete-header")
      .should("be.visible")
      .and("have.text", "Thank you for your order!");
  });
});
