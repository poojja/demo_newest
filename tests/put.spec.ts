import {test, expect} from "@playwright/test";

test("post method", async ({request})=>{

   const response =  await request.put("https://reqres.in/api/users/2",
        {
         data:{
            "name": "test",
  "job": "software tester"
         },
         headers:
         {
            "Content-Type": "application/json"
         }

    })

    expect(response.status()).toBe(200);

    const data = await response.json();

    console.log(data.name);
});