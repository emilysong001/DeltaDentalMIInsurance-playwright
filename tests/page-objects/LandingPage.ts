import { Page, Locator } from '@playwright/test';
import { LoginPage } from './LoginPage';

export class LandingPage {
    readonly page: Page;
    readonly loginOrRegister: Locator;
    readonly memberPortalLogin: Locator;
    readonly findADentist: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loginOrRegister = page.locator('#login-box-button');
        this.memberPortalLogin = page.locator('//div[@id=\'loginConsumer\']//a[@class=\'btn btn-sm btn-ghost\'][normalize-space()=\'Log in or Register\']');
        this.findADentist = page.locator('//a[text()=\' Find a Dentist\']');
    }

    async goTo() {
        await this.page.goto("" );
    }

    async goToMemberPortalLoginPage(): Promise<LoginPage> {
        await this.loginOrRegister.click();
        await this.memberPortalLogin.click();
        return new LoginPage(this.page);
    }
}
