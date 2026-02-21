import {test} from '../../utils/fixtures';
import {expect} from "@playwright/test";
import {APILogger} from "../../utils/logger";
import {config} from "../../api-test.config";
import {createToken} from "../../helpers/createToken";
import {faker} from '@faker-js/faker';
import {DateTime} from 'luxon';
import fs from "fs";
// let authToken: string;

test("Get book through bookId", async ({api}) => {
    const bookId = 1058;
    const response = await api
        // .url('https://restful-booker.herokuapp.com/')
        .path(`booking/${bookId}`)
        // .headers({Authorization:authToken})
        .clearAuth()
        .getRequest(200)

    console.log(response)
})

test("Get book through first and last name", async ({api}) => {
    const firstname = "John";
    const lastname = "Smith";
    const response = await api
        // .url('https://restful-booker.herokuapp.com/')
        .path('booking/')
        .params({firstname:firstname,lastname:lastname})
        // .headers({Authorization:authToken})
        .clearAuth()
        .getRequest(200)

    console.log(response)
})

test("create a new book", async ({api}) => {
    //create data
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
    const response = await api
        // .url('https://restful-booker.herokuapp.com/')
        .path('booking/')
        // .headers({Authorization:authToken})
        .body(requestBody)
        .clearAuth()
        .postRequest(200)

    console.log(response)
    const bookingId = response.bookingid;
})

test("update a new book", async ({api,authToken}) => {
    //create data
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
    const response = await api
        // .url('https://restful-booker.herokuapp.com/')
        .path('booking/')
        // .headers({Authorization:authToken})
        .body(requestBody)
        .clearAuth()
        .postRequest(200)

    console.log(response)
    const bookingId = response.bookingid;

    const responseSearch = await api
        // .url('https://restful-booker.herokuapp.com/')
        .path(`booking/${bookingId}`)
        // .headers({Authorization:authToken})
        .clearAuth()
        .getRequest(200)

    console.log(responseSearch)

    //read data from json

    const requestBody_put = {
        firstname: "JimP",
        lastname: "BrownP",
        totalprice: 111,
        depositpaid: true,
        bookingdates: {
            checkin: "2025-01-01",
            checkout: "2026-01-01"
        },
        additionalneeds: "Breakfast"
    }

    // authToken = await createToken( config.userName, config.password);
    // console.log(authToken);

    const response1 = await api
        .path(`booking/${bookingId}`)
         .headers({"Cookie":`token=${authToken}`})
         // .headers({Authorization:authToken})
        .body(requestBody_put)
        // .clearAuth()
        .putRequest(200)

    console.log(response1);
    // expect(response1.ok()).toBeTruthy();
    // expect(response1.status()).toBe(200);


})