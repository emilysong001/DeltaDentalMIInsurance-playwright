import {test, expect} from '@playwright/test'

test("Create static request using static body", async ({request}) => {
    const requestBody = {
        firstname: "Jim",
        lastname: "Brown",
        totalprice: 111,
        depositpaid: true,
        bookingdates: {
            checkin: "2025-01-01",
            checkout: "2026-01-01"
        },
        additionalneeds: "Breakfast"
    }
    //send request
    const response = await request.post("https://restful-booker.herokuapp.com/booking", {data: requestBody});

    const responseBody = await response.json();
    console.log(responseBody);

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    expect(responseBody).toHaveProperty("bookingid");
    expect(responseBody).toHaveProperty("booking");
    expect(responseBody).toHaveProperty("booking.additionalneeds");

})

