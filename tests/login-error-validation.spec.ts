import { test, expect } from '@playwright/test';
import { LandingPage } from '../page-objects/LandingPage';
import { LoginPage } from '../page-objects/LoginPage';

test.describe('Login Error Validation', () => {
    let landingPage: LandingPage;
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        landingPage = new LandingPage(page);
        await landingPage.goTo();
        const newPage = await test.step('Go to member portal login page', async () => {
            const pagePromise = page.context().waitForEvent('page');
            await landingPage.loginOrRegister.click();
            await landingPage.memberPortalLogin.click();
            return await pagePromise;
        });
        loginPage = new LoginPage(newPage);
    });

    test('Login with empty email and password', async () => {
        await loginPage.loginApplicationWithEmptyUserNamePassword();
        const actual = await loginPage.getAlertErrorMessage();
        console.log(actual);
        const expected = 'This field cannot be left blank';
        expect(actual).toEqual(expected);
    });

    // const credentials = [
    //     { invalidUserName: 'b@gmail.com', invalidPassword: '123' },
    //     { invalidUserName: 'acbcdf', invalidPassword: 'a123' },
    // ];
    //
    // for (const credential of credentials) {
    //     test(`Login with invalid email and password: ${credential.invalidUserName}`, async () => {
    //         await loginPage.loginApplicationWithInvalidUserName(credential.invalidUserName, credential.invalidPassword);
    //         const actual = await loginPage.getErrorMessage();
    //         console.log(actual);
    //         const expected = 'The username or password you entered is incorrect. If you continue to see this message, your account may be locked. Please contact Customer Service for assistance.';
    //         expect(actual).toEqual(expected);
    //     });
    // }
});
