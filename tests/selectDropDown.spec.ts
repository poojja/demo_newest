import {test,expect} from "@playwright/test";

test("select dropdown operations", async({page})=>{
    await page.goto("https://www.globalsqa.com/demo-site/select-dropdown-menu/");


    const country =  page.getByRole("combobox");
 

   //country.selectOption({label: "Anguilla"});
    // country.selectOption("AGO");
    country.selectOption({index:2});


    await page.waitForTimeout(5000);

})

test("another example", async({page})=>{
   await  page.goto("https://demoqa.com/select-menu");
   const selectValue = page.locator("#react-select-4-input");
    await selectValue.click();
      await page.waitForTimeout(5000);

})