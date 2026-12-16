import {test ,expect} from "@playwright/test"

test("testing", async({page})=>{
    await page.goto("https://demoqa.com/checkbox");


    await page.waitForLoadState("domcontentloaded");
    const chec= await page.getByRole("checkbox", {name:"Select Home"});

     await chec.click();
//await page.waitForTimeout(5000);

await expect(chec).toBeChecked();



 
})