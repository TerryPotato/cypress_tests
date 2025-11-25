const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      
    },
      baseUrl: 'https://www.saucedemo.com/',
      retries: 3,
      specPattern: "cypress/e2e/"
  },
});
