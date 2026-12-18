class DashboardPage
{

    constructor(page)
    {
      this.page=page;
      this.products= page.locator(".card-body");
    }

    async AddItemToCart(expectedItem)
    {
        const count=await this.products.count();
        console.log("Size of products is= "+count);


        //added to cart Page
        await this.products.first().waitFor();
        await this.products.filter({hasText: expectedItem}).locator(".w-10.rounded").click();
        let msg=await this.page.locator("text= Product Added To Cart ").textContent();
        console.log("Grabbed message is= "+msg);
    }

}
module.exports={DashboardPage};