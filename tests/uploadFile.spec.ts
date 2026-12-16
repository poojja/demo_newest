import {test, expect} from "@playwright/test";

test("upload file", async({page})=>{
         page.setDefaultNavigationTimeout(60000);
    await page.goto("https://demoqa.com/upload-download",{
    waitUntil: "domcontentloaded",
  });


    await page.locator('#uploadFile').setInputFiles("uploads/file.txt");
})

