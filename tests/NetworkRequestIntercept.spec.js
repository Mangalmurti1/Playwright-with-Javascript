const{customtest}=require('../tests/Utils/Fixtures');

customtest('Network Request Interception',async({authenticatedPage})=>
{
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        async route=> route.continue
        (
            {
               url : "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b11077ff1e24e33a3dc93be"
            }

        )
    );
    await authenticatedPage.locator("button[routerlink*=myorders]").click();
    await authenticatedPage.locator(".btn-primary").first().click();
  
});