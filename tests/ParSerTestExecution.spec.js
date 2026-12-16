//ParSerTestExecution
const{test}=require('@playwright/test');
test.describe.configure({mode:'parallel'});

test('@Mahesh Test1',async({page})=>
{
  await page.goto("https://www.google.com/");
});
test('Test2',async({page})=>
{
await page.goto("https://rahulshettyacademy.com/client/");
});
test('Test3',async({page,browserName})=>
{
  //test.skip(await browserName==='chromium','Intentionally skipped the test');
await page.goto("https://chatgpt.com/");

});