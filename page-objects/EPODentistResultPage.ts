
import { Page, Locator } from "@playwright/test";
import { BasePage } from "../abstractComponents/BasePage";

export class EPODentistResultPage extends BasePage {
    readonly searchResults: Locator;

    constructor(page: Page) {
        super(page);
        this.searchResults = page.locator(".col-md-12 h3").first();
    }

    async loadingEPODentistResultPage() {
        await this.waitForElementToAppear(this.searchResults);
    }
}
