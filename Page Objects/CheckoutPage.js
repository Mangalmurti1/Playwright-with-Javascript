class CheckoutPage
{
 constructor(page)
 {
   this.page=page;
   this.checkoutButton=page.locator("text=Checkout");
   this.selectCountry=page.locator(".user__address input");
   this.Countires=page.locator(".list-group-item");
   this.PlaceOrderButton= page.locator(".action__submit");
   this.msg=page.locator(".hero-primary");
 }
 async FillShippingInfo(type,con)
 {
await this.checkoutButton.click();
await this.selectCountry.pressSequentially(type,{delay:150});
await this.Countires.first().waitFor();
// const country=page.locator(".list-group-item");
// await country.first().waitFor();
const cli=this.page.getByText(con,{exact:true});
await cli.click();
//expect(await this.page.locator(".user__name label")).toHaveText("onkar123@gmail.com");
await this.PlaceOrderButton.click();
const message=await this.msg.textContent();
//console.log(message);
return this.msg;
//expect(await page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
 }

}
module.exports={CheckoutPage};