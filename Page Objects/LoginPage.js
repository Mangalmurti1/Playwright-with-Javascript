class LoginPage
{
   constructor(page)
   {
     this.page=page;
     this.username=page.locator("#userEmail");
     this.password=page.locator("#userPassword");
     this.loginButton=page.locator("input[name='login']");

   }

   async ValidLogin(username,password)
   {
     await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
   }
   async Goto()
   {
    await this.page.goto("https://rahulshettyacademy.com/client/");
   }

}
module.exports={LoginPage};