//Test Coverage
🧪 UI Automation Tests
✔ 1. Login Test
Opens login form section
Enters username & password from fixtures
Clicks login
Validates success message

✔ 2. Search Test
Uses Wikipedia search widget on the site
Searches using fixture keyword
Validates search output

✔ 3. Add to Cart Test
Opens product section
Adds a product
Goes to cart
Validates product exists in cart


🧪API Automation Tests

Tests are written using cy.request().

✔ 1. GET API Test (reqres.in)
Fetch product list
Validate status = 200
Ensure product data exists

✔ 2. Get Product Search and search result validation
✔ 3. POST create user with email tests

INSTALLLATION-
Open terminal and run:
cd path/to/the/project
Install Dependencies:
npm install

-Run in open mode
npx cypress open
or
/node_modules/.bin/cypress open
-Run Headless
npx cypress run
/node_modules/.bin/cypress open

-Run UI tests:
npx cypress run --spec "cypress/e2e/ui_Tests/\*"

-Run API tests:
npx cypress run --spec "cypress/e2e/api_Tests/\*"
