import {defineConfig} from '@playwright/test';

export default defineConfig({
    reporter: String(process.env.PW_TEST_REPORTER).includes('idea') ? 'null' : [['list']],
    use: {
        baseURL: 'https://www.deltadentalmi.com/',
        // baseURL:'https://restful-booker.herokuapp.com/',
        headless: false,
        // screenshot: 'off' | 'on' | 'only-on-failure'
        screenshot: 'on',
        video: 'retain-on-failure',
        // trace: 'on-first-retry',   //record only if the test fails first time
        trace: 'on',   //always record
    },
    // projects: [
    //     {
    //         name: 'api-testing',
    //         testMatch: 'test*',
    //         dependencies: ['smoke-tests']
    //     },
    //     {
    //         name: 'smoke-tests',
    //         testMatch: 'smoke*',
    //     }
    // ]

});
