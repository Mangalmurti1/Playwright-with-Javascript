
const {test, expect} =require('@playwright/test');



test('Browser context Playwright test', async ({browser})=>
{
  const context=await browser.newContext();
     const page= await context.newPage();
     await page.goto("https://rahulshettyacademy.com/client/")
     console.log("Title of the page is = "+await page.title());
     await expect(page).toHaveTitle("Let's Shop")



});
test('Page context Playwright test',async ({page})=>
 {
  await page.goto("https://www.google.com/");
  console.log("Title of the page is = "+await page.title())
  await expect(page).toHaveTitle("Google")

 });

 test('Login Functionality', async ({page})=>
{
await page.goto("https://rahulshettyacademy.com/client/");
const username=page.locator("#userEmail");
const pass=page.locator("#userPassword");
const loginButton=page.locator("input[name='login']");
const products=page.locator(".card-body b");

await username.fill("onkar123@gmail.com");
await pass.fill("Test@12345Mahesh");
await loginButton.click();
const prodnames=await products.allTextContents();
console.log(prodnames);

});

test('OtherValidatons',async({page})=>
{
  //await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  // page.on('dialog',dialog=>dialog.accept());
  // //await page.pause();
  // await page.locator("#confirmbtn").click();
  // await page.getByRole("Button",{name:'Mouse Hover'}).hover();
 await page.goto("https://demo.automationtesting.in/Frames.html");
  const outFrame=await page.getByRole("link",{name:'Single Iframe '}).textContent();
  console.log("I am outside of the frame ="+outFrame);
  const framesPage=await page.frameLocator("#singleframe");
  await framesPage.locator("input[type='text']").fill("Hello Mahesh I am inside the frame..");
   
});