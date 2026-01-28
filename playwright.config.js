const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000,
  retries: 0,
  use: {
    headless: false,
    browserName: 'chromium',
    viewport: { width: 1280, height: 720 }
  },
  reporter: [['html', { open: 'never' }]]
});
