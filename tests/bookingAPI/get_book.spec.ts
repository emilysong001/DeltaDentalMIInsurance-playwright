import {test,expect} from '@playwright/test'

test("test get book by id", async({request})=>{
    const bookingId = 96;
    const response = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingId}`);
    const responseBody =await response.json();

    console.log(responseBody);

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

})

test("test get book by name", async({request})=>{
    const firstname = "Lacy";
    const response = await request.get("https://restful-booker.herokuapp.com/booking/",{params:{firstname}});
    const responseBody =await response.json();

    //console.log(responseBody);
    console.log("result test");
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

})

test("test get book by name John", async({request})=>{
    const firstname = "John";
    const response = await request.get("https://restful-booker.herokuapp.com/booking/",{params:{firstname}});
    const responseBody =await response.json();

    //console.log(responseBody);
    for (const item of responseBody){
expect(item).toHaveProperty('bookingid');
expect(typeof item.bookingid).toBe('number');
expect(item.bookingid).toBeGreaterThan(0);
    }

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

})


