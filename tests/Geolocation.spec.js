const{test}=require('@playwright/test');

test('SSL/TLS certificate required',async({page})=>
{
 await page.goto("https://browserleaks.com/geo");
});