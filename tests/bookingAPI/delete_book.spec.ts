import {test, expect} from '@playwright/test';
import fs from "fs";
import {faker} from "@faker-js/faker";
import {DateTime} from "luxon";

test("delete book", async ({request}) => {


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


    //get book
    const response_get = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingId}`);
    const responseBody_get = await response_get.json();
    console.log(response_get);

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
    const jsonFile = "testData/requestBody_put.json";
    const requestBody_put: any = JSON.parse(fs.readFileSync(jsonFile, 'utf-8'));


    const response1 = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingId}`,
        {
            data: requestBody_put,
            headers: {"Cookie": `token=${token}`}
        }
    );
    const responseBody1 = await response1.json();
    console.log(responseBody1);
    expect(response1.ok()).toBeTruthy();
    expect(response1.status()).toBe(200);

    //delete booking

    const response_delete = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingId}`,
        {headers: {"Cookie": `token = ${token}`}});
    expect(response_delete.status()).toBe(201);
    expect(response_delete.statusText()).toBe("Created");


})