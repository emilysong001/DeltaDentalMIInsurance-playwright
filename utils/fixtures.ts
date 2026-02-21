import {test as base} from '@playwright/test';
import {RequestHandler} from './request-handler';
import {APILogger} from "./logger";
import {config} from '../api-test.config'
import {createToken} from "../helpers/createToken";

export type testOptions = {
    api: RequestHandler
    config: typeof config
}

export type WorkerFixture = {
    authToken: string
}


export const test = base.extend<testOptions, WorkerFixture>({

    authToken: [async ({}, use) => {
        // create a temporary request handler just for login
        const token = await createToken(config.userName, config.password);
        await use(token);
    }, {scope: 'worker'}],

    api: async ({request, authToken}, use) => {
        const logger = new APILogger(); // Replace with your actual logger implementation
        const requestHandler = new RequestHandler(request, config.apiBaseUrl, logger, authToken);
        await use(requestHandler);
    },


    config: async ({}, use) => {
        await use(config);
    }

})