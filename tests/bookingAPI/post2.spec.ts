import {test, expect} from '@playwright/test';
import fs from 'fs';


function readJson(filePath: string) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

test("Create static request using static body", async ({request}) => {

    //read data from json
    const jsonFile = "testData/requestBody.json";
    // const requestBody:any = JSON.parse(fs.readFileSync(jsonFile,'utf-8'));

    const requestBody = readJson(jsonFile);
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

