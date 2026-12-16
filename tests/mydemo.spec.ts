import {test, expect} from "@playwright/test"

/*test("get particualr coloum value by row", async({page})=>{
    const name = "Angelica Ramos";
    await page.goto("https://datatables.net/");

    await page.waitForLoadState("domcontentloaded");

     const salary = await page.locator("#myTable tbody tr").filter({hasText:"Angelica Ramos"}).locator("td:nth-child(9)").textContent();

     console.log(salary);

     await page.waitForTimeout(5000);
});*/

/*test("delete", async({page})=>{
    const name = "Angelica Ramos";
    await page.goto("https://datatables.net/");

    await page.waitForLoadState("domcontentloaded");

     const row =  page.locator("#myTable tbody tr").filter({hasText:"Angelica Ramos"});

       await expect(row).toBeVisible();

       row.locator("td:nth-child(2)").click();
       await page.waitForTimeout(5000);
     await page.getByRole("button", {name: /Delete/i}).click();

   

     await page.locator(".DTE_Action_Remove").getByRole("button",{name:/Delete/i}).click();

       await page.waitForTimeout(5000);

       await expect(row).toHaveCount(0);
});*/

test('Verify descending sorting on Name column', async ({ page }) => {

  // Open website
  await page.goto('https://datatables.net/');

  // Locate Name column header
  const nameHeader = page.getByRole('columnheader', { name: /Name/ });

  // Verify initial ascending order
  //await expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');

  // Click once to change ascending to descending
  await nameHeader.click();

  // Verify descending sort attribute
  //await expect(nameHeader).toHaveAttribute('aria-sort', 'descending');

  // Get all visible names from the first column
  const nameCells = page.locator('#example tbody tr td:nth-child(1)');

  const actualNames = await nameCells.allTextContents();

  // Create expected descending alphabetical order
  const expectedNames = [...actualNames].sort((a, b) =>
    b.localeCompare(a, 'en')
  );

  // Assert actual order matches expected order
  expect(actualNames).toEqual(expectedNames);

  console.log('Names are sorted in descending order:', actualNames);
});