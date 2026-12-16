import {test, expect} from "@playwright/test";

test("post method", async ({request})=>{
   const response =  await request.post("https://reqres.in/api/users",
        {
            data:
            {
                "name": "morpheus",
                "job": "leader"
            },
            headers: {
                "Content-Type": "application/json",
            }
        }

       
    )
    expect(response.status()).toBe(201);
})