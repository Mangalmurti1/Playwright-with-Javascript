// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';
import { permission } from 'node:process';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  testDir: './tests/',
  timeout: 40 *1000,
  expect :
  {
    timeout: 40*1000,
  },
  reporter: [
        ['html'],
        ['allure-playwright']
    ],
 
  use: {
  browserName : 'chromium',
  headless: false,
    launchOptions: {
        slowMo: 1000
    },
    trace:'on',
    screenshot:'retain-on-failure',
    //ignoreHTTPSErrors:true,
    permission:['geolocation']

  },
});
module.exports = config;
