const base = require('@playwright/test');
const { APiUtils } = require('./APiUtils.js');
const { request } = require('@playwright/test');

let token;
let OrderId;
const LoginPayload = {userEmail: "onkar123@gmail.com",userPassword: "Test@12345Mahesh"};
const OrderPaylod = {orders: [{country: "New Zealand",productOrderedId: "6960eac0c941646b7a8b3e68"}]};


exports.customtest = base.test.extend(
  {

    authenticatedPage: async ({ browser }, use) => {

        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://rahulshettyacademy.com/client');
        await page.locator('#userEmail').fill('onkar123@gmail.com');
        await page.locator('#userPassword').fill('Test@12345Mahesh');
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');
        await use(page);
        // Teardown
        await context.close();
    },

    createOrder: async ({request}, use) => 
      {

        //LoginAPI           
          const LoginapiContext = request;
         //const LoginapiContext= await request.newContext();
         const loginResponse= await LoginapiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data:LoginPayload
        
            }); 
            //expect(loginResponse.ok()).toBeTruthy();
            const loginResponseJson= await loginResponse.json();
            token=loginResponseJson.token;
            console.log("\n Grabbed token is = "+token);
        
         //CreateOrderAPI
          const OrderAPIContext=request;
         // const OrderAPIContext=await request.newContext();   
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
        
        await use({ token, OrderId });
        await LoginapiContext.dispose();
    },

    testDataForOrder: 
    {
        productName: 'ADIDAS ORIGINAL',
        userEmail: 'rahulshettyw@gmail.com',
        userPassword: 'Learning@830$3mK3'
    }
  
});