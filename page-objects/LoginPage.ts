import { Page, Locator } from '@playwright/test';
import {RegisterPage} from "./RegisterPage";

export class LoginPage {
    readonly page: Page;
    readonly userName: Locator;
    readonly passWord: Locator;
    readonly login: Locator;
    readonly alertErrorMessage: Locator;
    readonly errorMessage: Locator;
    readonly memberPortalRegister: Locator;

    constructor(page: Page) {
        this.page = page;
        this.userName = page.locator('//input[@autocomplete="username"]');
        this.passWord = page.locator('//input[@type="password"]');
        this.login = page.locator('//input[@type="submit"]');
        this.alertErrorMessage = page.locator("//p[contains(@class, \'okta-form-input-error\') and @role=\'alert\']");
        this.errorMessage = page.locator("//div[contains(@class,'okta-form-infobox-error') and @role='alert']/p");
        this.memberPortalRegister = page.locator('//a[@id="landingLink2"]');
    }

    async loginApplicationWithEmptyUserNamePassword() {
        await this.login.waitFor();
        await this.login.click();
    }

    async loginApplicationWithInvalidUserName(userName: string, passWord: string) {
        await this.userName.waitFor();
        await this.userName.fill(userName);
        await this.passWord.fill(passWord);
        await this.login.click();
    }

    async getAlertErrorMessage() {
        await this.alertErrorMessage.waitFor();
        return await this.alertErrorMessage.textContent();
    }

    async getErrorMessage() {
        await this.errorMessage.waitFor();
        return await this.errorMessage.textContent();
    }

    async goToMemberPortalRegisterPage() {
        await this.memberPortalRegister.click();
        return new RegisterPage(this.page);
    }
}
