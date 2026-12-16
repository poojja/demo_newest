import {test, expect} from "@playwright/test";

test("Dropdown", async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/dropdown");

     //await page.locator("#dropdown").selectOption({index:1 });

     await page.locator("#dropdown").selectOption("Option 2");

     

   
})