
import { Page, Locator } from "@playwright/test";
import { AbstractComponent } from "../abstractComponents/AbstractComponent";

export class EPODentistResultPage extends AbstractComponent {
    readonly searchResults: Locator;

    constructor(page: Page) {
        super(page);
        this.searchResults = page.locator(".col-md-12 h3").first();
    }

    async loadingEPODentistResultPage() {
        await this.waitForElementToAppear(this.searchResults);
    }
}
