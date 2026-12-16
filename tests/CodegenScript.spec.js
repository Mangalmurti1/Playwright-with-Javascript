import { test, expect } from '@playwright/test';

test('CodegenScript', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/client/');
 // await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
 // await page.getByRole('textbox', { name: 'email@example.com' }).click();
  await page.getByRole('textbox', { name: 'email@example.com' }).fill('onkar123@gmail.com');
 // await page.getByRole('textbox', { name: 'enter your passsword' }).click();
  //await page.getByRole('textbox', { name: 'enter your passsword' }).click();
  await page.getByRole('textbox', { name: 'enter your passsword' }).fill('Test@12345Mahesh');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('navigation')).toMatchAriaSnapshot(`- button " Cart"`);
});