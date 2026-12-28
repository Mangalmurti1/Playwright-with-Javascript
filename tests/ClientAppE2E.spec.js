const { setDefaultTimeout } = require('@cucumber/cucumber');
const{test,expect}=require('@playwright/test');
const DataSet=JSON.parse(JSON.stringify(require('../Utils/TestData')));
//setDefaultTimeout(90*1000);
for (const data of DataSet)
{
test(`Test for product ${data.expectedItem}`,async({page})=>
{
  
//const expectedItem="ADIDAS ORIGINAL";
//const type="aus";
//const con=" Australia";
await page.goto("https://rahulshettyacademy.com/client/");
const username=page.locator("#userEmail");
const pass=page.locator("#userPassword");
const loginButton=page.locator("input[name='login']");


await username.fill(data.username);
await pass.fill(data.password);
await loginButton.click();

const products=page.locator(".card-body");
const count=await products.count();
console.log("Size of products is= "+count);


//added to cart Page
await products.first().waitFor();
products.filter({hasText: data.expectedItem}).locator(".w-10.rounded").click();
let msg=await page.locator("text= Product Added To Cart ").textContent();
console.log("Grabbed message is= "+msg);

//verifying item present at cart page
await page.locator("button[routerlink*='cart']").click();
await page.locator(".infoWrap").first().waitFor();
let bool = await page.locator(`h3:has-text('${data.expectedItem}')`).isVisible();
expect(bool).toBeTruthy();

//if item present then we are entering details and place order
await page.locator("text=Checkout").click();
await page.locator(".user__address input").pressSequentially(data.type,{delay:150});
await page.locator(".list-group-item").first().waitFor();
const country=page.locator(".list-group-item");
await country.first().waitFor();
const cli= await country.filter({hasText:data.con});
await cli.click();
expect(await page.locator(".user__name label")).toHaveText(data.username);
await page.locator(".action__submit").click();

//order confirmation page
expect(await page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
const OrderId=await page.locator(".em-spacer-1 label[class='ng-star-inserted']").textContent();
console.log(OrderId);

await page.locator(".btn-custom .fa-handshake-o").click();
await page.locator(".ng-star-inserted tr").first().waitFor();
const PlacedOrders=await page.locator("tbody tr");
const total=await PlacedOrders.count();
console.log(total);

//View Item from Myorders page
let str=await OrderId.split("|")[1].trim();
// let str1=await str[1].split(" ");
// let bt=str.count();
console.log("String size = "+str);
for(let x=0;x<total;x++)
{
   const actualText= await PlacedOrders.nth(x).locator("th[scope='row']").textContent();
 if( await actualText.trim().includes(str))
 {
    await PlacedOrders.nth(x).locator(".btn-primary").click();
     console.log("Matching Order ID found at location = "+(x+1));
    break;
 }
}

// const summaryOrderId=await page.locator(".col-text").textContent();
// expect(summaryOrderId.trim().includes(str)).toBeTruthy();
await expect(page.locator(".col-text")).toContainText(str);

});
}