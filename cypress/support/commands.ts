Cypress.Commands.add("login", () => {
  cy.fixture("login").then((data) => {
    cy.visit("/login");
    cy.get("input[type='email']").eq(0).type(data.email);
    cy.get("input[type='password']").type(data.password);
    cy.get("button[data-qa='login-button']").click();
    cy.get(".navbar-nav").should("contain", data.username);
    cy.log("logged in as " + `${data.username}`);
  });
});
declare global {
  namespace Cypress {
    interface Chainable {
      login(): Chainable<void>;
    }
  }
}
