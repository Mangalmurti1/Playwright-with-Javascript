const shalina=require('@playwright/test');
const{browser,request}=require('@playwright/test');

let token;
const shalinaLoginPayload= {countryCode:"+91",mobileNumber:"8483048546",emailId:"",mode:"whatsapp",otp:"123456"};
const ticketPayload={contentType:null,requestType:"450",image:null,description:"ShalinaMedspaceTicketText"};


exports.MyTest= shalina.test.extend(
{
    WebLogin:async({browser},use)=>
    {
       const UILoginContext=await browser.newContext();
       const page= await UILoginContext.newPage();
       await page.goto("https://happy-plant-0b4327603.4.azurestaticapps.net/");
  await page.getByRole("Link",{name:'Login'}).click();
  await page.locator(".MuiInputBase-colorPrimary").first().click();
  await page.locator("._countryName_go2nm_44").filter({hasText:'India'}).click();
  await page.getByPlaceholder("Enter Mobile no.").fill("8483048546");
  await page.getByRole('Button', {name:'Continue'}).click();
  await page.getByPlaceholder("Enter Verification Code").fill("123456");
  await page.getByRole('Button',{name:'Login'}).click();

  await use(page);
  await UILoginContext.close();
    },



    authenticatedLogin: async({},use)=>
    {
      const loginContext=await request.newContext();
      const shalinaLoginResponse= await loginContext.post("https://shalina-qa-drupal-web-app.azurewebsites.net/api/user/signin",
     {
       data: shalinaLoginPayload
     });

     const shalinaLoginJson= await shalinaLoginResponse.json();
    //  console.log(shalinaLoginJson.data.token);
      token=await shalinaLoginJson.data.token;
     console.log("\n Token is ="+token);
     await use(token);

     await loginContext.dispose();
    },

    TicketCreation: async({authenticatedLogin},use)=>
    {
        const TicketContext= await request.newContext();
        const ticketResponse= await TicketContext.post("https://shalina-qa-drupal-web-app.azurewebsites.net/api/request/submit",
            {
               data: ticketPayload,
               params:
               {
                'lang_code':'en'
               },
               headers:
               {
                'authorization': `Bearer ${token}`,
                'content-type': 'application/json'
               }
                
            });

      const ticketResponseJson = await ticketResponse.text();

      console.log("\n After creation of ticket its response is = "+ticketResponseJson);

      const TicketResponseBody=await JSON.parse(ticketResponseJson);
      await use(
        {resBody: TicketResponseBody,
         ticketpayoad: ticketPayload,
        });
      await TicketContext.dispose();

    }




});