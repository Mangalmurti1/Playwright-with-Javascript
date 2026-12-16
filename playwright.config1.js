// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';
import names from 'possible-typed-array-names';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config=({
  //retries:1,
  //workers:2,
  testDir: './tests/',
  timeout: 40 *1000,
  expect :
  {
    timeout: 40*1000,
  },
  reporter : 'html',
  projects:
  [
    {
    name: 'Safari execution',
    use: 
    {
     browserName : 'webkit',
     headless: false,
     launchOptions: {
        slowMo: 1000
     },
     trace:'on',
     screenshot:'retain-on-failure',
     //...devices['iPhone SE (3rd gen) landscape']
     
         }
    },
    {
      name:'Chrome execution',
      use:{
      browserName : 'chromium',
  headless: true,
    launchOptions: {
        slowMo: 1000
    },
    trace:'on',
    screenshot:'on',
    //viewport: {width:1000,height:720},
   // ...devices['iPhone 11 Pro Max'],
    video: 'retain-on-failure'
     

  }
    }

  ]
 
  
});
module.exports = config;
