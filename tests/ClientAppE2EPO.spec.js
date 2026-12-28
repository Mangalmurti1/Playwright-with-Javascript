const{test,expect}=require('@playwright/test');
const{POManager}=require('../Page Objects/POManager');
//const DataSet=JSON.parse(JSON.stringify(require('../Utils/TestData')));

test('End To End flow',async({page})=>
{
 
//LoginPage   
const username="onkar123@gmail.com";
const password="Test@12345Mahesh";
const expectedItem="ADIDAS ORIGINAL";
const type="br";
const con=" Virgin Islands (British)";
const pm= new POManager(page,expect);
const LP = await pm.getLoginPage();
//const LP = new LoginPage(page);
await LP.Goto();
await LP.ValidLogin(username,password);

//DashboardPage
const DP=await pm.getDashboardPage(page);
await DP.AddItemToCart(expectedItem);

//verifying item present at cart page
const CP=pm.getCartPage(page);
let bool=await CP.verifyItemPresentInCart(expectedItem);
expect(bool).toBeTruthy();

//if item present then we are entering details and place order
const ChkPage= pm.getCheckoutPage(page);
const successMessage=await ChkPage.FillShippingInfo(type,con);
await expect(successMessage).toHaveText(" Thankyou for the order. ");

//order confirmation page
const ocp= pm.getOrderconfirmationPage(page,expect);
await ocp.FindAndViewOrder();


});