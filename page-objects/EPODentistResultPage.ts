import { Page, Locator } from "@playwright/test";
import { AbstractComponent } from "../abstractComponents/AbstractComponent";

export class EPODentistResultPage extends AbstractComponent {
    readonly searchResults: Locator;

    constructor(page: Page) {
        super(page);
        this.searchResults = page.locator("(//div[@class='col-md-12']/h3)[1]");
    }

    async loadingEPODentistResultPage() {
        await this.waitForElementToAppear(this.searchResults);
    }
}
