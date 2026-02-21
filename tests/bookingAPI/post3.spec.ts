import {test, expect} from '@playwright/test';
import {faker} from '@faker-js/faker';
import {DateTime} from 'luxon';

test("Create static request using static body", async ({request}) => {

    // data generation
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalPrice = faker.number.int({min: 100, max: 5000});
    const depositPaid = faker.datatype.boolean();
    const checkin = DateTime.now().toFormat('yyyy-MM-dd');
    const checkout = DateTime.now().plus({day: 5}).toFormat('yyyy-MM-dd');
    const additionNeeds = "breakfast";
    const requestBody = {
        firstname: firstName,
        lastname: lastName,
        totalprice: totalPrice,
        depositpaid: depositPaid,
        bookingdates: {
            checkin: checkin,
            checkout: checkout
        },
        additionalneeds: additionNeeds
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

