const { When, Then ,Given, setDefaultTimeout} = require('@cucumber/cucumber');
const{POManager}=require('../../Page Objects/POManager');
const{expect}=require('@playwright/test');
const playwright=require('@playwright/test');
setDefaultTimeout(60*1000);

Given('a login to Ecommerce application with {string} and {string}',{timeout:60*1000},  async function (username, password) {
  // this.browser = await playwright.chromium.launch(
  //   {
  //     headless:false
  //   });
  // this.context= await this.browser.newContext();
  // this.page= await this.context.newPage();
  // this.pm= new POManager(this.page,expect);
  const LP = await this.pm.getLoginPage();
  await LP.Goto();
  await LP.ValidLogin(username,password);
});

When('add {string} to Cart', async function (expectedItem) {
  const DP=await this.pm.getDashboardPage(this.page);
await DP.AddItemToCart(expectedItem);
});

Then('Verify {string} displayed in the Cart', async function (expectedItem) {
  const CP=await this.pm.getCartPage(this.page);
let bool=await CP.verifyItemPresentInCart(expectedItem);
expect(bool).toBeTruthy();
});

When('Enter valid details like {string} & {string} and Place the order',async function (type,con) {
  const ChkPage=await this.pm.getCheckoutPage(this.page);
const successMessage=await ChkPage.FillShippingInfo(type,con);
await expect(successMessage).toHaveText(" Thankyou for the order. ");
});

Then('Verify Order is present in the OrderHistory', async function () {
  const ocp= await this.pm.getOrderconfirmationPage(this.page);
await ocp.FindAndViewOrder();
});