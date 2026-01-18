import { test, expect, Page } from '@playwright/test';
import { LandingPage } from '../page-objects/LandingPage';
import { LoginPage } from '../page-objects/LoginPage';
import { RegisterPage } from '../page-objects/RegisterPage';

test.describe('Register Error Validation', () => {
    let registerPage: RegisterPage;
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
        registerPage = await loginPage.goToMemberPortalRegisterPage();
    });

    test('Verify register with empty information', async () => {
        await registerPage.registerNewAccountWithEmptyInformation();
        const actual = await registerPage.getErrorMessage();
        console.log(actual);
        const expected = "Please fill in all required details";
        expect(actual).toBe(expected);

        const actualAlertMessage = await registerPage.getAlertErrorMessage();
        console.log(actualAlertMessage);
        const expectedAlertMessage = "This field is required";
        expect(actualAlertMessage).toBe(expectedAlertMessage);
    });

    // const invalidRegisterData = [
    //     { fName: "Emily", lName: "Song", ssn: "123", dob: "10/20/2000" },
    // ];
    //
    // for (const data of invalidRegisterData) {
    //     test(`Verify register with invalid information: ${data.fName}`, async () => {
    //         await registerPage.registerNewAccountWithInvalidInformation(data.fName, data.lName, data.ssn, data.dob);
    //         const actual = await registerPage.getErrorMessage();
    //         console.log(actual);
    //         const expected = "Please fill in all required details";
    //         expect(actual).toBe(expected);
    //     });
    // }
});
