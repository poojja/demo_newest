# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demo-site\loginMyTest.spec.ts >> dashbaord checking
- Location: tests\demo-site\loginMyTest.spec.ts:3:1

# Error details

```
Error: locator.screenshot: Test ended.
Call log:
  - waiting for locator('ul li').filter({ hasText: 'Logged in as' })

```

# Test source

```ts
  1  | import {test, expect} from "@playwright/test";
  2  | 
  3  | test("dashbaord checking", async({page})=>{
  4  |     await page.goto("https://automationexercise.com/login");
  5  |     await page.locator('.login-form').getByRole('textbox', {name: 'Email Address'}).fill('testquel19@gmail.com');
  6  |     await page.getByRole('textbox', {name: 'Password'}).fill('12345678');
  7  |     await page.getByRole('button',{name:'Login'}).click(); 
  8  | 
  9  | 
> 10 |      page.locator('ul li').filter({hasText:'Logged in as'}).screenshot();
     |                                                             ^ Error: locator.screenshot: Test ended.
  11 |     
  12 |    // await expect(page).toHaveURL('https://automationexercise.com/');
  13 | })
```