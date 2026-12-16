const{test,expect,request}=require('@playwright/test');
require('../tests/Utils/APiUtils');

const { type } = require('node:os');

let token;
let OrderId;
const LoginPayload={userEmail:"onkar123@gmail.com",userPassword:"Test@12345Mahesh"};
const OrderPaylod= {"orders":[{country:"New Zealand",productOrderedId:"6960eac0c941646b7a8b3e68"}]};


test.beforeAll(async()=>
{
 //LoginAPI   
 const LoginapiContext= await request.newContext();
 const loginResponse= await LoginapiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data:LoginPayload

    }); 
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson= await loginResponse.json();
    token=loginResponseJson.token;
    console.log("\n Grabbed token is = "+token);

 //CreateOrderAPI
 const OrderAPIContext=await request.newContext();   
 const OrderResponse=await OrderAPIContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
        data:OrderPaylod,
        headers:
        {
         'Authorization': token,
         'Content-type':'application/json'
        },
    });
    const OrderResponseJson=await OrderResponse.json();
    console.log("\n Below is the generated JSON after order creation");
    console.log(OrderResponseJson);
    OrderId=await OrderResponseJson.orders[0];
    console.log("\n Out of above JSON, the OrderId is= "+OrderId );

});

test('Place the order',async({page})=>
{
   //const APIutils= new APIUtils(LoginapiContext);
    await page.addInitScript(val=>
    {
        window.localStorage.setItem('token',val)
    },token);
    
//const expectedItem="iphone 13 pro";
await page.goto("https://rahulshettyacademy.com/client/");

//OrderVerificationCode
await page.locator(".btn-custom .fa-handshake-o").click();
await page.locator(".ng-star-inserted tr").first().waitFor();
const PlacedOrders=await page.locator("tbody tr");
const total=await PlacedOrders.count();
console.log("\n Total ordered items are ="+total);

for(let x=0;x<total;x++)
{
   const actualText= await PlacedOrders.nth(x).locator("th[scope='row']").textContent();
 if( await actualText.trim().includes(OrderId))
 {
    await PlacedOrders.nth(x).locator(".btn-primary").click();
     console.log("\n Inside ordered items, the matching Order ID found at location = "+(x+1));
    break;
 }
}
const summaryOrderId=await page.locator(".col-text").textContent();
await expect(OrderId.includes(summaryOrderId)).toBeTruthy();

});