class APIUtils
{

    constructor(LoginapiContext)
    {
       this.LoginapiContext=LoginapiContext;
    }
   async getToken()
    {
        const loginResponse= await LoginapiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data:LoginPayload

    }); 
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson= await loginResponse.json();
    token=loginResponseJson.token;
    console.log("\n Grabbed token is = "+token);
    }    
}
module.exports={APIUtils}