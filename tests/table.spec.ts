import { test, expect, Locator } from "@playwright/test"

test.describe("table", () => {
let table: Locator;
    test.beforeEach("initial setting", async({page})=>{
        await page.goto("https://datatables.net/");
        table= page.locator("#myTable");
        await expect(table.locator("tbody tr").first()).toBeVisible();
    })

   /* test("Search specific name by search box", async ({ page }) => {

        const searchName = "Colleen Hurst";
    
        const searchBox = await page.getByRole("searchbox", { name: /Search:/ });
        await searchBox.fill(searchName);
        await page.waitForTimeout(10000);

        const expectResult = await table.locator("tr td:nth-child(4)").innerText();
        console.log("expected value " + expectResult);
        await expect(searchName).toContain(expectResult);

    })*/
    test("Sort by name", async({page})=>{
         await page.waitForTimeout(10000);
         const namecolounm = table.locator("tbody tr td:nth-child(4)");
       let nameWithoutSorting = await namecolounm.allTextContents();
      // console.log(`without sorting name  ${nameWithoutSorting} `);

      const nameHeader =   table.locator("thead tr th:nth-child(4)");

     await nameHeader.click();
     let nameWithDescending = await namecolounm.allTextContents();
    // console.log(` asc sorting name ${nameWithAscending} `);

     const expectedAsc = [...nameWithDescending].sort((a, b) => b.localeCompare(a) );
     expect(nameWithDescending).toEqual(expectedAsc);
     //console.log(` expected sorting name ${expectedAsc} `);
    })

})
