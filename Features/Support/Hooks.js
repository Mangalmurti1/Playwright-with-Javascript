const { After, Before, AfterAll, BeforeStep, AfterStep, BeforeAll, Status } = require('@cucumber/cucumber');
const { POManager } = require('../../Page Objects/POManager');
const { expect } = require('@playwright/test');
const playwright = require('@playwright/test');
//const { after } = require('node:test');


Before({ timeout: 120 * 1000 },async function () {
    this.browser = await playwright.chromium.launch(
        {
            headless: false
        });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.pm = new POManager(this.page, expect);
});

After(function () {
    console.log("I am executed after scenario");

});
BeforeStep(function ({ pickleStep }) {
    console.log("Currently executing step = " + pickleStep.text);

});

AfterStep({ timeout: 120 * 1000 },async function({pickleStep,result})
{
    if(result.status=== Status.FAILED)
    {
      await this.page.screenshot({path:'Failed.png'});
    }
    else
    {
         await this.page.screenshot({path:'Passed.png'});
    }
console.log(pickleStep.text + "executed");

});

