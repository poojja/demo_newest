import {test, expect} from "@playwright/test";

test("dashbaord checking", async({page})=>{
    await page.goto("https://automationexercise.com/login");
    await page.locator('.login-form').getByRole('textbox', {name: 'Email Address'}).fill('testquel19@gmail.com');
    await page.getByRole('textbox', {name: 'Password'}).fill('12345678');
    await page.getByRole('button',{name:'Login'}).click(); 


     page.locator('ul li').filter({hasText:'Logged in as'}).screenshot();
    
   // await expect(page).toHaveURL('https://automationexercise.com/');
})