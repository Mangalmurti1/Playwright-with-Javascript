const{test,expect}=require('@playwright/test');
const{MyTest}=require('../tests/Utils/ShalinaFixtures');

MyTest('QAShalinaWebsite',async({WebLogin,authenticatedLogin,TicketCreation,page})=>
{
    console.log("\n Hello Mahesh");
    console.log("\n Status of ticket is = "+TicketCreation.resBody.status);
    await WebLogin.goto("https://happy-plant-0b4327603.4.azurestaticapps.net/");
    await WebLogin.locator("._arrow_r2mfp_22").click();
    await WebLogin.getByRole("listitem").filter({hasText:'My Profile'}).click();
    await WebLogin.locator("#simple-tab-4").click();
    await WebLogin.locator("._requestCol_7oixp_77").filter({hasText:TicketCreation.ticketpayoad.description});
    console.log("\n Provided description of ticket is = "+TicketCreation.ticketpayoad.description);
    const actualText= await WebLogin.locator("._shotText_7oixp_126");
    expect(actualText).toHaveText(TicketCreation.ticketpayoad.description);
   
});