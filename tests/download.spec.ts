import { test, expect } from "@playwright/test"

test.describe("Download Files", () => {


    test("Perform file downloading", async ({ page }) => {

        await page.goto("https://demoqa.com/upload-download");

        const downloadPromise = page.waitForEvent('download');

        await page.getByRole('button', { name: "Download" }).click();

        const download = await downloadPromise;

        await download.saveAs('uploads/sampleFile.jpeg');

    })

    test("upload file", async ({ page }) => {

        await page.goto("https://demoqa.com/upload-download");
        await page.locator("#uploadFile").setInputFiles('uploads/sampleFile.jpeg');
        await page.waitForTimeout(5000);


    })
})