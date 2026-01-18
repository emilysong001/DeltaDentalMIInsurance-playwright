import {Locator, Page} from '@playwright/test';
import {LoginPage} from './LoginPage';
import {FindDentistPage} from "./FindDentistPage";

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
        await this.memberPortalLogin.click();
        await this.page.screenshot({ path: 'debug_after_memberPortalLogin.png' });
        console.log('Current URL after memberPortalLogin click:', this.page.url());
        const loginPage = new LoginPage(this.page);
        await loginPage.memberPortalRegister.waitFor();
        return loginPage;
    }

    async goToFindADentistPage(): Promise<FindDentistPage> {
        await this.findADentist.click();
        return new FindDentistPage(this.page);
    }
}
