const { expect } = require("@playwright/test");

const{same}=require('../tests/Utils/FixByMahesh');

same('MyFix',async({page,Login,token,CreateOrder})=>
{   
    await console.log("\n I logged in from the fixtures file and come back to tospec file to perform below the actions");
    await console.log("\n Token is =" + token );
   // await CreateOrder.goto("https://rahulshettyacademy.com/client");
    await Login.locator("button[routerlink*='myorders']").click();
    await Login.locator("tbody tr").filter({hasText:CreateOrder}).locator(".btn-primary").click();
    await expect(await Login.locator(".col-text")).toHaveText(CreateOrder);


   
});