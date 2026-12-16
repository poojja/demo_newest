import {test, expect} from "@playwright/test";

test("frames", async({page})=>{

    await page.goto("http://uitestingplayground.com/frames");

    const frameLocator =  page.frameLocator("#frame-outer").frameLocator("#frame-inner");

   await  frameLocator.getByRole("button",{name: "Edit"}).click();

   await expect(frameLocator.locator("#result")).toContainText("Edit");
})