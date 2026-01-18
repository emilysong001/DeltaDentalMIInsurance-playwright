import { Page, Locator } from "@playwright/test";
import { AbstractComponent } from "../abstractComponents/AbstractComponent";
import { EPODentistPage } from "./EPODentistPage";

export class FindDentistPage extends AbstractComponent {
    readonly findADentistArrow: Locator;
    readonly ppo: Locator;
    readonly deltaCareUSA: Locator;
    readonly epo: Locator;
    readonly healthyKidsDental: Locator;
    readonly miHealthLink: Locator;

    constructor(page: Page) {
        super(page);
        this.findADentistArrow = page.locator("a[href='#sub-nav']");
        this.ppo = page.getByRole('link', { name: 'Delta Dental PPO and Delta Dental Premier' });
        this.deltaCareUSA = page.getByRole('link', { name: 'DeltaCare USA' });
        this.epo = page.getByRole('link', { name: 'Delta Dental EPO' });
        this.healthyKidsDental = page.getByRole('link', { name: 'Healthy Kids Dental' });
        this.miHealthLink = page.getByRole('link', { name: 'MI Health Link' });
    }

    private async navigate(locator: Locator): Promise<Page> {
        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            this.findADentistArrow.click(),
            this.waitForElementToAppear(locator),
            locator.click()
        ]);
        return newPage;
    }

    async goToPPOPage(): Promise<Page> {
        return this.navigate(this.ppo);
    }

    async goToDeltaCareUSAPage(): Promise<Page> {
        return this.navigate(this.deltaCareUSA);
    }

    async goToEPOPage(): Promise<EPODentistPage> {
        const newPage = await this.navigate(this.epo);
        return new EPODentistPage(newPage);
    }

    async goToHealthyKidsDentalPage(): Promise<Page> {
        return this.navigate(this.healthyKidsDental);
    }

    async goToMIHealthLinkPage(): Promise<Page> {
        return this.navigate(this.miHealthLink);
    }
}
