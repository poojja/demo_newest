import { test, expect } from '@playwright/test';

test('Find name and delete that row', async ({ page }) => {
  await page.goto('https://demoqa.com/webtables');

  const row = page.getByRole("table").locator("tbody").locator("tr");
  const row_count = await row.count();

  for (let index = 0; index < await row_count; index++) {

    const name = await row.nth(index).locator("td").nth(0).textContent();

    if (name === "Kierra") {
      await row.nth(index).locator("td").last().getByTitle("Delete").click();
    }
  }

});

test('Search row and perform action', async ({ page }) => {
  await page.goto("https://demoqa.com/webtables");
  const expectedValue = "Alden";
  const searchBox = page.locator("#searchBox");
  await searchBox.click();
  await searchBox.fill(expectedValue);

  const row = page.locator("table").locator("tbody").locator("tr");
  const actualValue = await row.locator("td").nth(0).textContent();
  //const actualValue = await actualValueRow.
  let rowFetchData

  if (expectedValue === actualValue) {
    rowFetchData = await row.locator("td").nth(3).innerText();
  }

  console.log(rowFetchData);

})

test("Verify that all names are sorted alphabetically", async ({ page }) => {
  await page.goto("https://datatables.net/");

  let names = await page.locator("#example tbody tr td:first-child").allTextContents();
  let sortNames = names.sort();

  await expect(names).toEqual(sortNames);
})

test("Verify Descending Sort", async ({ page }) => {
  await page.goto("https://datatables.net/");

  await page.getByRole("columnheader", { name: 'Name Toggle ordering More...' }).click();

  let names = await page.locator("#example tbody tr td:first-child").allTextContents();
  let sortNames = names.sort();


  await expect(names).toEqual(sortNames);
})

test("Partial Search", async ({ page }) => {
  await page.goto("https://datatables.net/");
  const searchBox = page.locator("#dt-search-0");
  await searchBox.click();
  await searchBox.fill("Account");
  const table = page.locator("#example tbody tr");
  const rows = await table.count();
  console.log("row count " + rows);
  const colums = await page.locator("#example thead tr:first-child th").count();
  let found ;
  console.log("total colm" + colums);

  for (let i = 0; i < rows; i++) {
       found = false;
    for (let j = 0; j < colums; j++) {
      const expectedValue = await table.nth(i).locator("td").nth(j).innerText();
      if (expectedValue.includes("Account")) {
        found = true;
        break;
      }

    }

  }

 
 expect(found).toBeTruthy();


  //await expect(values).toContain("Account");

})

test("duplicate value", async({page})=>{
  const str = "hi, hi i am pooja";

const words = str.split(" ");
const seen = new Set();
const duplicates = new Set();

for (const word of words) {
    if (seen.has(word)) {
        duplicates.add(word);
    } else {
        seen.add(word);
    }
}

console.log(duplicates);
})
