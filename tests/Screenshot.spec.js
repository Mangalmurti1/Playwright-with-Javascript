const{test}=require('@playwright/test');

test('Screenshot Capture',async({page})=>
{
        await page.goto('https://rahulshettyacademy.com/client');
        await page.locator('#userEmail').fill('onkar123@gmail.com');
        await page.locator('#userPassword').fill('Test@12345Mahesh');
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');

        await page.screenshot({path: 'PageScreenshot.png'});
        await page.locator(".blinkingText").screenshot({path: 'ElementScreenshot.png'});
});