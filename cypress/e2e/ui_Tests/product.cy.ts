describe.skip("Search Test", () => {
  it("Searches for a product", () => {
    cy.visit("/products");
    cy.fixture("data").then((data) => {
      cy.get("#search_product").type(data.productName);
      cy.get("#submit_search").click();
      cy.get(".choose").click();
      cy.get(".product-information")
        .should("contain", data.productName)
        .and("contain", data.productPrice)
        .and("contain", data.productBrand);
      cy.log(
        "Product Name: " +
          `${data.productName}` +
          "Price " +
          `${data.productPrice}` +
          "Brand " +
          `${data.productBrand}`
      );
    });
  });
  it("Scenario: Add to cart and verify product details", () => {
    cy.visit("product_details/13");
    cy.fixture("data").then((data) => {
      cy.get(".product-information > span> button").click();
      cy.get(".text-center").should(
        "contain",
        "Your product has been added to cart."
      );
      cy.get(".text-center > a").click();
      cy.get(".cart_description").should("contain", data.productName);
      cy.get(".cart_price").should("contain", data.productPrice);
      //.and("contain", data.productBrand);
      cy.log(
        "Product Name: " +
          `${data.productName}` +
          "Price " +
          `${data.productPrice}` +
          "Brand " +
          `${data.productBrand}`
      );
    });
  });
});
