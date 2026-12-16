const base=require('@playwright/test');
const{request}=require('@playwright/test');

let grabbedToken;
let orderID;
const LoginPayload={userEmail:"onkar123@gmail.com",userPassword:"Test@12345Mahesh"};
const CreateOrderPayload={"orders":[{country:"China",productOrderedId:"6960eae1c941646b7a8b3ed3"}]};

exports.same=base.test.extend(
{
   Login: async({browser},use)=>
   {
    const context= await browser.newContext();
    const page= await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("#userEmail").fill("onkar123@gmail.com");
    await page.locator("#userPassword").fill("Test@12345Mahesh");
    await page.locator("input[name='login']").click();
    await page.waitForLoadState('networkidle');
    await use(page);
    await context.close();
   },

   token :async({},use)=>
   {
       const apiContext= await request.newContext();
      const LoginResponse= await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
           data : LoginPayload,
        });
        const JsonResponse= await LoginResponse.json();
         grabbedToken= await JsonResponse.token;

        await use(grabbedToken);
        await apiContext.dispose();
   },

   CreateOrder : async({token,Login},use)=>
   {
     const apiContext=await request.newContext();
     const orderResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data:CreateOrderPayload,
            headers:
            {
                'Authorization': token,
                'content-type' : 'application/json'

            }
        }
     )
     const OrderJson= await orderResponse.json();
     orderID= await OrderJson.orders[0];
     console.log("\n Grabbed order ID from fixture file is = "+ orderID);

     await use(orderID);
     await apiContext.dispose();

   }

    
});

