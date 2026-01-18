import { test, expect } from '@playwright/test';
import { LandingPage } from '../page-objects/LandingPage';
import { LoginPage } from '../page-objects/LoginPage';
import { RegisterPage } from '../page-objects/RegisterPage';

test.describe('Register Page Validation', () => {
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

    test('Verify labels on register page', async () => {
        await expect(registerPage.firstNameLabel).toHaveText("First Name");
        await expect(registerPage.lastNameLabel).toHaveText("Last Name");
        await expect(registerPage.ssnLabel).toHaveText("Subscriber Social Security Number or Member ID");
        await expect(registerPage.dateOfBirthLabel).toHaveText("Date of Birth (mm/dd/yyyy)");
        await expect(registerPage.selectMemberTypeLabel).toHaveText("Select Member Type");
    });
});
