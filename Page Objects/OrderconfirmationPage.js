class OrderconfirmationPage
{

      constructor(page,expect)
      {
        this.page=page;
        this.expect=expect;
        this.OrderId=page.locator(".em-spacer-1 label[class='ng-star-inserted']");
        this.Myorderbutton=page.locator("button[routerlink*='myorders']");
        this.displayedOrders= page.locator(".ng-star-inserted tr");
        this.ord= page.locator("tbody tr");;
      }

      async getOrderID()
      {
        const OrderIdText=await this.OrderId.textContent();
        console.log(OrderIdText);
        return OrderIdText;
      }

async FindAndViewOrder()
{
    const OrderId = await this.getOrderID();
await this.Myorderbutton.click();
await this.displayedOrders.first().waitFor();
//const PlacedOrders=await page.locator("tbody tr");
const total= await this.ord.count();
console.log("Total displayed orders are = "+total);
 
//View Item from Myorders page
let str=await OrderId.split("|")[1].trim();
// let str1=await str[1].split(" ");
// let bt=str.count();
console.log("Exact Order ID is = "+str);
for(let x=0;x<total;x++)
{
   const actualText= await this.ord.nth(x).locator("th[scope='row']").textContent();
 if( await actualText.trim().includes(str))
 {
    await this.ord.nth(x).locator(".btn-primary").click();
     console.log("Matching Order ID found at location = "+(x+1));
    break;
 }
}

await this.expect(this.page.locator(".col-text")).toContainText(str);
}
}
module.exports={OrderconfirmationPage};