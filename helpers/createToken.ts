import {RequestHandler} from "../utils/request-handler";
import {APILogger} from "../utils/logger"; // optional, if needed
import {config} from "../api-test.config"; // for base URL
import {request} from '@playwright/test'

export async function createToken(email: string, password: string) {
    const context = await request.newContext();
    const logger = new APILogger(); // Replace with your actual logger implementation
    const api = new RequestHandler(context, config.apiBaseUrl, logger);
    try {
        const response = await api
            .path("auth/")
            .body({ username: email, password })
            // .body({
            //     "username": email,
            //     "password": password
            // })
            .postRequest(200);
        return response.token;
    } catch (error) {
        throw new Error(`Token creation failed: ${error}`);
    } finally {
        await context.dispose();
    }

}