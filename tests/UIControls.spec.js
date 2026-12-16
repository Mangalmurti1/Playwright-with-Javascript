const{test, expect}=require('@playwright/test');

test('StaticDrop-RadioButton',async({page})=>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const username=page.locator("#username");
const pass=page.locator("#password");
const SignInButton=page.locator("#signInBtn");   
const radioButton=page.locator("label.customradio");
const popUpOk= page.locator("#okayBtn");
const dropdown=page.locator("select.form-control");
const FreeaccessLink=page.locator("a[href*='documents-request']");

await expect (FreeaccessLink).toHaveAttribute("class","blinkingText");
await username.fill("rahulshettyacademy");
await pass.fill("Learning@830$3mK2");
await radioButton.last().click();
console.log("Text of displayed pop up = "+await page.locator(".modal-body").textContent());
await popUpOk.click();
const size=dropdown.locator("option");
await dropdown.selectOption("consult");
//await page.pause();
//console.log("Total options are = "+await size.count());
await expect(radioButton.last()).toBeChecked();
console.log("Radio Button click status = "+await radioButton.last().isChecked());
await SignInButton.click();

});

test('Child Window',async({browser})=>
{
    const context=await browser.newContext();
    const page= await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const username=page.locator("#username");
    const FreeaccessLink=await page.locator("a[href*='documents-request']");

    const[newPage]=await Promise.all([
     context.waitForEvent('page'),
     FreeaccessLink.click(),
    ])
    const text=await newPage.locator(".im-para.red").textContent();
    //Please email us at mentor@rahulshettyacademy.com with below template to receive response
  
    let str=await text.split("with");
       console.log("First array of strings are = "+str);
   let main=await str[0].split("@");
      console.log("Second array of strings are = "+main);
      let newPass=await main[1].split(".")[0].trim();
console.log("Grabbed text is = "+newPass);
await username.fill(newPass);
await page.pause();
console.log("Entered text is = "+ await username.inputValue());



});