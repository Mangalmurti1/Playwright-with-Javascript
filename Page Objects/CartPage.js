class CartPage
{
  constructor(page)
  {
    this.page=page;
    this.cartButton= page.locator("button[routerlink*='cart']");
    this.cartItems= page.locator(".infoWrap");

  }

  async verifyItemPresentInCart(expectedItem)
  {
    let bool;
    await this.cartButton.click();
    await this.cartItems.first().waitFor();
    return bool = await this.page.locator(`h3:has-text('${expectedItem}')`).isVisible();
    //expect(bool).toBeTruthy();
  }

}
module.exports={CartPage};