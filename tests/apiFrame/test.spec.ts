import {test} from '../../utils/fixtures';
import {expect} from "@playwright/test";
import {APILogger} from "../../utils/logger";
import {config} from "../../api-test.config";
import {createToken} from "../../helpers/createToken";

// test.use({
//     extraHTTPHeaders:{
//
//     },
// })

let authToken: string;
test.beforeAll('get token', async ({config}) => {

    authToken = await createToken( config.userName, config.password);
    console.log(authToken);
})

test("testing using framework", async ({api}) => {
    const firstname = "Emily";
    const response = await api
        // .url('https://restful-booker.herokuapp.com/')
        .path('booking/')
        // .headers({Authorization:authToken})
        .params({firstname})
        .clearAuth()
        .getRequest(200)

    console.log(response)
    // .headers({})
    // .body({})
    //
    // const responseBody =await response.json();


})

test('logger', () => {
    const logger = new APILogger();
    logger.logRequest('GET', 'https://example.com/api/data', {Authorization: 'token'}, {foo: 'bar'});
    logger.logResponse(200, {foo: 'bar'});
    const logs = logger.getRecentLogs();
    console.log(logs)
})
