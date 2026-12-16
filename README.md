# CSE482 — Automated Software Testing (Part B: Cypress E2E)

## Prerequisites
- Node.js 18+ (v22 installed)
- npm

## Setup
```bash
npm install
```

## Running Tests
```bash
# Run all Cypress tests (Task 1 + Task 2)
npx cypress run

# Run only Task 1 specs
npx cypress run --spec "cypress/e2e/task1_*.cy.js"

# Run only Task 2 spec
npx cypress run --spec "cypress/e2e/task2_advanced.cy.js"

# Open Cypress interactive Test Runner
npx cypress open
```

## Project Structure
- `cypress/e2e/task1_login.cy.js`: Task 1 Login Tests 1–3 (valid login, wrong password, empty fields).
- `cypress/e2e/task1_navigation_and_form.cy.js`: Task 1 Navigation Tests 1–2 & Checkout Form Test 1.
- `cypress/e2e/task1_bonus.cy.js`: Task 1 Bonus/Extra Practice tests (visibility + `cy.contains()`, sort dropdown + `cy.screenshot()`, and logout flow).
- `cypress/e2e/task2_advanced.cy.js`: Task 2 spec covering `beforeEach()` hook, 3 assertion types (`be.visible`, `have.text`, `have.attr`), negative assertion (`not.exist`), element alias (`@usernameInput`), and custom `cy.login()` command.
- `cypress/support/commands.js`: Custom `cy.login(username, password)` command.

## Task 2 Reflection (Challenge & Solution)
One challenge I encountered during Task 2 was keeping test setup clean without duplicating login steps or `cy.visit()` calls across multiple spec files. Initially, repeating the username, password, and button click selectors in every test made the suite verbose and harder to maintain if a selector changed. I solved this by introducing a `beforeEach(() => cy.visit("/"))` hook inside `task2_advanced.cy.js` and moving the login flow into a reusable `cy.login()` custom command in `cypress/support/commands.js` (imported via `cypress/support/e2e.js`). Using aliases (`@usernameInput`) also helped verify that chained interactions target the exact same DOM element cleanly without re-querying selectors.
