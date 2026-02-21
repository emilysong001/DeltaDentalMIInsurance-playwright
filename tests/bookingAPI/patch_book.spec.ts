import {test, expect} from '@playwright/test';
import fs from "fs";
import {faker} from "@faker-js/faker";
import {DateTime} from "luxon";

test("patch book", async ({request}) => {


    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalPrice = faker.number.int({min: 100, max: 5000});
    const depositPaid = faker.datatype.boolean();
    const checkin = DateTime.now().toFormat('yyyy-MM-dd');
    const checkout = DateTime.now().plus({day: 5}).toFormat('yyyy-MM-dd');
    const additionNeeds = "breakfast";
    const requestBody_create = {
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
    const response_create = await request.post("https://restful-booker.herokuapp.com/booking", {data: requestBody_create});

    const responseBody_create = await response_create.json();
    console.log(responseBody_create);
    const bookingId = responseBody_create.bookingid;
    console.log(bookingId);

    //generate token
    const requestBody = {
        username: "admin",
        password: "password123"
    };
    const response = await request.post("https://restful-booker.herokuapp.com/auth", {data: requestBody});

    const responseBody = await response.json();
    console.log(responseBody);
    const token = responseBody.token;
    console.log(token);

    //read data from json
    const jsonFile = "testData/requestBody_patch.json";
    const requestBody_patch: any = JSON.parse(fs.readFileSync(jsonFile, 'utf-8'));


    const response1 = await request.patch(`https://restful-booker.herokuapp.com/booking/${bookingId}`,
        {
            data: requestBody_patch,
            headers: {"Cookie": `token=${token}`}
        }
    );
    const responseBody1 = await response1.json();
    console.log(responseBody1);
    expect(response1.ok()).toBeTruthy();
    expect(response1.status()).toBe(200);


})