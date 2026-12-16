import {test, expect} from "@playwright/test";

/*test("webtable actions", async({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/tables");

   // const rows_my = page.locator("#table1 tbody tr")

    const rows = page.locator("#table1 tbody tr")
    const rowCount = await rows.count();

    //console.log(rowCount);

    for(let i=0; i<rowCount; i++)
    {
        const colValue = await rows.nth(i).locator("td").nth(1).textContent();
        if(colValue === "Frank")
        {
              await rows.nth(i).locator("td").nth(5).getByRole("link", {name: "delete"}).click();
              break;
        }
    }
    
})

test("sorting", async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/tables");

    const names =await page.locator("#table1 tbody tr td:first-child").allTextContents();

  const sortNames=   [...names].sort();

   expect(names).toEqual(sortNames);
})


test("second list sort", async({page})=>{
    await page.goto("https://datatables.net/");

  const postion =   page.getByRole('columnheader', { name: 'Name Toggle ordering More...' });
  const actionPostion = await postion.click();
  const table = await page.locator("#myTable tbody tr td:nth-child(4)").allTextContents();
 
const sortvalue = [...table].sort();

expect(table).toEqual(sortvalue);

})

test("salary price", async({page})=>{

    await page.goto("https://datatables.net/");

    const prices = await page.locator("#myTable tbody tr td:nth-child(9)").allTextContents();
    const expectResult = prices.map(price => Number(price.replace("$", "").replace(/,/g, ""))).sort((a,b)=> a-b);

    await page.getByRole('columnheader', { name: 'Salary Toggle ordering More...' }).click();
await page.waitForTimeout(1000); 
    const NewPrices=  await page.locator("#myTable tbody tr td:nth-child(9)").allTextContents();
await page.waitForTimeout(1000);
    const actualResult = NewPrices.map(price=> Number(price.replace("$", "").replace(/,/g, "")));

    expect(expectResult).toEqual(actualResult);
   
})*/
