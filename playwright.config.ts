import { defineConfig } from '@playwright/test';
export default defineConfig({
  use: {
    baseURL: 'https://www.deltadentalmi.com/',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    // trace: 'on-first-retry',   //record only if the test fails first time
    trace: 'on',   //always record
  },
});
