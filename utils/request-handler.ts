import {APIRequestContext, expect} from '@playwright/test';
import {APILogger} from "./logger";


export class RequestHandler {
    private request: APIRequestContext;
    private baseUrl: string | undefined;
    private apiPath: string = '';
    private queryParams: Record<string, any> = {};
    private apiHeaders: Record<string, string> = {};
    private apiBody: object = {};

    private defaultBaseUrl: string;
    private logger: APILogger;
    private defaultToken: string;
    private clearAuthFlag: boolean=false;

    constructor(request: APIRequestContext, apiBaseUrl: string, logger: APILogger, authToken: string='') {
        this.request = request;
        this.defaultBaseUrl = apiBaseUrl;
        this.logger = logger;
        this.defaultToken = authToken;

    }

    url(url: string) {
        this.baseUrl = url;
        return this;
    };

    path(path: string) {
        this.apiPath = path;
        return this;
    }

    params(params: object) {
        this.queryParams = params as Record<string, any>;
        return this;
    }

    headers(headers: Record<string, string>) {
        this.apiHeaders = headers;
        console.log(this.apiHeaders);
        return this;
    }

    body(body: object) {
        this.apiBody = body;
        return this;
    }

    clearAuth(){
        this.clearAuthFlag = true;
        return this;
    }

    private getUrl() {
        // prefer explicit baseUrl; fall back to defaultBaseUrl
        const base = this.baseUrl || this.defaultBaseUrl;
        if (!base) {
            throw new Error('No base URL configured for RequestHandler');
        }

        // Build URL using base so relative apiPath works correctly
        const url = new URL(this.apiPath || '', base);
        for (const [key, value] of Object.entries(this.queryParams)) {
            url.searchParams.append(key, String(value));
        }

        console.log("url", url.toString())
        return url.toString();
    }

    async getRequest(statusCode: number) {
        const url = this.getUrl();
        this.logger.logRequest('GET', url, this.getHeaders());

        const response = await this.request.get(url, {
            headers: this.getHeaders()
        });
        this.cleanupFields()
        const actualStatus = response.status();
        const responseJSON = await response.json();
        this.logger.logResponse(actualStatus,responseJSON)

        expect(actualStatus).toEqual(statusCode)

        // correctly call response.json()
        return await responseJSON;
    }

    async postRequest(statusCode: number) {
        const url = this.getUrl();
        this.logger.logRequest('POST', url, this.getHeaders(),this.apiBody);
        const response = await this.request.post(url, {
            headers: this.getHeaders(),
            data: this.apiBody

        });
        this.cleanupFields()
        const actualStatus = response.status();
        const responseJSON = await response.json();
        this.logger.logResponse(actualStatus,responseJSON)
        expect(actualStatus).toEqual(statusCode)

        // correctly call response.json()
        return responseJSON;
    }

    async putRequest(statusCode: number) {
        const url = this.getUrl();
        this.logger.logRequest('PUT', url, this.getHeaders(),this.apiBody);
        const response = await this.request.put(url, {
            headers: this.getHeaders(),
            data: this.apiBody

        });
        this.cleanupFields()
        const actualStatus = response.status();
        const responseJSON = await response.json();
        this.logger.logResponse(actualStatus,responseJSON)
        expect(actualStatus).toEqual(statusCode)

        // correctly call response.json()
        return responseJSON;
    }

    async deleteRequest(statusCode: number) {
        const url = this.getUrl();
        this.logger.logRequest('DELETE', url, this.getHeaders());
        const response = await this.request.delete(url, {
            headers: this.getHeaders(),

        });
        this.cleanupFields()
        const actualStatus = response.status();
        const responseJSON = await response.json();
        this.logger.logResponse(actualStatus,responseJSON)
        expect(actualStatus).toEqual(statusCode)

        // correctly call response.json()
        return responseJSON;
    }


    private getHeaders(){
        if(!this.clearAuthFlag){
            this.apiHeaders['Authorization'] = this.apiHeaders['Authorization']|| this.defaultToken;
        }
        return this.apiHeaders;
    }

    private cleanupFields() {
        this.baseUrl = undefined;
        this.apiPath = '';
        this.queryParams = {};
        this.apiHeaders = {};
        this.apiBody = {};
        this.clearAuthFlag = false;
    }


}