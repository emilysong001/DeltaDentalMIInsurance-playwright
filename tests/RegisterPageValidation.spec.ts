import { test, expect } from '@playwright/test';
import { LandingPage } from '../page-objects/LandingPage';
import { LoginPage } from '../page-objects/LoginPage';
import { RegisterPage } from '../page-objects/RegisterPage';

test.describe('Register Page Validation', () => {
    let registerPage: RegisterPage;

    test.beforeEach(async ({ page }) => {
        const landingPage = new LandingPage(page);
        await landingPage.goTo();
        const loginPage = await landingPage.goToMemberPortalLoginPage();
        //const loginPage = new LoginPage(loginPageTab);
        registerPage = await loginPage.goToMemberPortalRegisterPage();
        await registerPage.loadingRegisterPage();
    });

    test('Verify labels on register page', async () => {
        await expect(registerPage.firstNameLabel).toHaveText("First Name");
        await expect(registerPage.lastNameLabel).toHaveText("Last Name");
        await expect(registerPage.ssnLabel).toHaveText("Social Security Number or Member ID of Subscriber");
        await expect(registerPage.dateOfBirthLabel).toHaveText("Date of Birth");
        await expect(registerPage.selectMemberTypeLabel).toHaveText("Select Member Type");
    });
});
