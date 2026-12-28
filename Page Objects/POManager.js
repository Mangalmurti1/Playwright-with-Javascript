const{LoginPage}=require('../Page Objects/LoginPage');
const {DashboardPage}=require('../Page Objects/DashboardPage');
const{CartPage}=require('../Page Objects/CartPage');
const{CheckoutPage}=require('../Page Objects/CheckoutPage');
const { OrderconfirmationPage } = require('../Page Objects/OrderconfirmationPage');

class POManager
{
  constructor(page,expect)
  {
    this.page=page;
    this.expect=expect;
   this.LP = new LoginPage(page);
   this.DP=new DashboardPage(page);
   this. CP=new CartPage(page);
   this.ChkPage= new CheckoutPage(page);
   this.ocp= new OrderconfirmationPage(page,expect);
  }
  getLoginPage()
  {
    return this.LP;
  }
  getDashboardPage()
  {
    return this.DP;
  }
  getCartPage()
  {
    return this.CP;
  }
   getOrderconfirmationPage()
  {
    return this.ocp;
  }

   getCheckoutPage()
  {
    return this.ChkPage;
  }
}
module.exports={POManager};