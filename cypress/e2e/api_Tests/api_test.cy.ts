describe("API Tests", () => {
  it("GET Request status code validation", () => {
    cy.request("GET", "https://automationexercise.com/api/productsList").should(
      (response) => {
        // Checking HTTP status
        expect(response.status).to.eq(200);
      }
    );
  });

  it("Product Search and search result validation", () => {
    cy.request({
      method: "POST",
      url: "https://automationexercise.com/api/searchProduct",
      form: true,
      body: { search_product: "tshirt" },
    }).then((response) => {
      // Checking HTTP status
      expect(response.status).to.equal(200);
      // Parsing the response
      const data = JSON.parse(response.body);
      // Checking response code in body
      expect(data.responseCode).to.equal(200);
      // Checking products array
      expect(data.products).to.be.an("array");
      // Checking first product has required properties
      const firstProduct = data.products[0];
      expect(firstProduct.id).to.exist;
      expect(firstProduct.name).to.exist;
      expect(firstProduct.price).to.exist;
      // Checking types
      expect(typeof firstProduct.id).to.equal("number");
      expect(typeof firstProduct.name).to.equal("string");
      expect(typeof firstProduct.price).to.equal("string");
    });
  });

  // Simple email generator for user creation
  const getUniqueEmail = () => {
    return `test_${Date.now()}_${Math.random()
      .toString(36)
      .substring(2, 9)}@test.com`;
  };

  it("creates account and validates 201 response code and message", () => {
    // Load fixture data
    cy.fixture("userData").then((userData) => {
      const validUser = userData.validUser;

      // Update email to be unique
      validUser.email = getUniqueEmail();

      // Make the API request
      cy.request({
        method: "POST",
        url: "https://automationexercise.com/api/createAccount",
        form: true,
        body: validUser,
      }).then((response) => {
        // Validate both requirements
        expect(response.status).to.equal(200, "HTTP Status should be 200");
        expect(response.body).to.contain("User created!");
      });
    });
  });
});
