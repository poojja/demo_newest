import { test, expect } from "@playwright/test";

test("get method", async ({request}) => {
    
   const response =  await request.get("https://reqres.in/api/users/2"
    )

    expect(response.status()).toBe(200);

    const data = await response.json();

    console.log(`print data ${JSON.stringify(data, null, 2)}`)
});