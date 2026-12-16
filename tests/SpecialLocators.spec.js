const{test,expect}=require('@playwright/test');

test('Special Locators',async({page})=>
{
  /*
  1. Global level timeout : You have declared golbal time as 5 sec and your app will take more than 5 then 
  you can configure it in 'playwright.config.js' file i.e.
  expect:{
     timeout:9000,
  },
     else you can set at test level as well
     e.g. test.setTimeout(450000); i.e. 45sec 
  2.Test level timeout i.e. 9seconds.applied for assertions.
  e.g.  const sloConfigure= expect.configure({timeout:9000});
  then use like sloConfigure(page.locator......).toHaveText();

  3. Step level timeout, if you think perticular step requires more than configured timeout time then use
  await expect(page.locator('.navbar')).toBeVisible({ timeout: 10000 });

  4. Action Level, like click(),textContent() etc.
     4.1 in playwright.config.js 
        use:
            {
              actionTimeout: 10000,
   
          }
     4.2 in test level
         page.setDefaultTimeout(9000); i.e 9 sec 
         means it override the action timeout set inside config file except step level action timeout like
         await expect(page.locator('.navbar')).toBeVisible({ timeout: 10000 });   
}


  */

  await page.goto("https://rahulshettyacademy.com/angularpractice/");
  await page.getByLabel("Check me out if you Love IceCreams!").check();
  await page.getByLabel("Employed").click();
  await page.getByLabel("Gender").selectOption("Female");
  await page.getByPlaceholder("Password").fill("Hello Mahesh");
  await page.getByRole("link",{name:"Shop"}).click();
  await page.locator(".col-md-6").filter({hasText:"Blackberry"}).getByRole("Button").click();
});