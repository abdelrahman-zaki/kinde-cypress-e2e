const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    chromeWebSecurity: true,
    experimentalSessionAndOrigin: false,
    video: false,
  }
});