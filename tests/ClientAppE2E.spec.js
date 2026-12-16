const{test,expect}=require('@playwright/test');

test('End To End flow',async({page})=>
{
const expectedItem="iphone 13 pro";
await page.goto("https://rahulshettyacademy.com/client/");
const username=page.locator("#userEmail");
const pass=page.locator("#userPassword");
const loginButton=page.locator("input[name='login']");
const products=page.locator(".card-body");

await username.fill("onkar123@gmail.com");
await pass.fill("Test@12345Mahesh");
await loginButton.click();

const count=await products.count();
console.log("Size of products is= "+count);

for(let i=0;i<count;i++)
{
    if(await products.nth(i).locator("b").textContent()==expectedItem)
    {
       await products.nth(i).locator(".w-10.rounded").click();
       console.log("Congratulations..."+expectedItem + " found at "+(i+1)+" location");
       break;
    }
    
    
}

let msg=await page.locator("text= Product Added To Cart ").textContent();
console.log("Grabbed message is= "+msg);

await page.locator("button[routerlink*='cart']").click();
await page.locator(".infoWrap").first().waitFor();
let bool=await page.locator("h3:has-text('iphone 13 pro')").isVisible();
expect(bool).toBeTruthy();

await page.locator("text=Checkout").click();
await page.locator(".user__address input").pressSequentially("ind",{delay:150});
await page.locator(".list-group-item").first().waitFor();
const country=await page.locator(".list-group-item");
const count1= await country.count();

//await page.pause();
await console.log("Count is = "+count1);
for(let c=0;c<count1;c++)
{
    if(await country.nth(c).locator("text=India").textContent()===" India")
      {
        await country.nth(c).locator("text=India").click();
        console.log("CLICKED...");
        break;
      }
}
expect(await page.locator(".user__name label")).toHaveText("onkar123@gmail.com");
await page.locator(".action__submit").click();
expect(await page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
const OrderId=await page.locator(".em-spacer-1 label[class='ng-star-inserted']").textContent();
console.log(OrderId);

await page.locator(".btn-custom .fa-handshake-o").click();
await page.locator(".ng-star-inserted tr").first().waitFor();
const PlacedOrders=await page.locator("tbody tr");
const total=await PlacedOrders.count();
console.log(total);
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
const summaryOrderId=await page.locator(".col-text").textContent();
await expect(summaryOrderId.includes(str)).toBeTruthy();

});