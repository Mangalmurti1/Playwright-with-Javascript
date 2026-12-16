const{customtest}=require('./Utils/Fixtures');

const fakeResponse={data:[],message:"No Orders"};

customtest('Network Interception',async({authenticatedPage})=>
{

   await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",async route=>
   {
        const actualResponse=await route.fetch();
        await route.fulfill({actualResponse,fakeResponse});
   });
   await authenticatedPage.locator("button[routerlink*=myorders]").click();
   console.log(await authenticatedPage.locator("div .ng-star-inserted").textContent());

});