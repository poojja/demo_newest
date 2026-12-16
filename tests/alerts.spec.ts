import {test, expect} from "@playwright/test";

test("alerts", async({page})=>{

    await page.goto("http://uitestingplayground.com/alerts");

    page.on('dialog', async dialog=>{
 console.log(dialog.message());
        await dialog.dismiss();
    })

    await page.locator("#confirmButton").click();

})