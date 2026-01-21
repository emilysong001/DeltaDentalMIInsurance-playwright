import {Page, Locator} from "@playwright/test";
import {AbstractComponent} from "../abstractComponents/AbstractComponent";
import {EPODentistResultPage} from "./EPODentistResultPage";

export class EPODentistPage extends AbstractComponent {
    readonly zipCode: Locator;
    readonly address: Locator;
    readonly city: Locator;
    readonly state: Locator;
    readonly maximumDistance: Locator;
    readonly numberOfResults: Locator;
    readonly dentistLastName: Locator;
    readonly searchButton: Locator;
    readonly errorMessage1: Locator;
    readonly errorMessage2: Locator;
    readonly errorMessage3: Locator;

    constructor(page: Page) {
        super(page);
        this.zipCode = page.locator("#UserZip");
        this.address = page.locator("#UserAddress");
        this.city = page.locator("#UserCity");
        this.state = page.locator("#UserState");
        this.maximumDistance = page.locator("#MaxMile");
        this.numberOfResults = page.locator("#MaxQuantity");
        this.dentistLastName = page.locator("#DentistLastName");
        this.searchButton = page.getByRole('button', {name: 'Search'});
        this.errorMessage1 = page.locator(".validation-summary-errors ul li:nth-child(1)");
        this.errorMessage2 = page.locator(".validation-summary-errors ul li:nth-child(2)");
        this.errorMessage3 = page.locator(".validation-summary-errors ul li:nth-child(3)");
    }

    async loadingEPODentistPage() {
        await this.waitForElementToAppear(this.zipCode);
    }

    async searchWithBasicCredentials(zipCode: string, city: string, state: string, maximumDistance: number, numberOfResults: string) {
        await this.zipCode.fill(zipCode);
        await this.enterText(this.city, city);
        // await this.city.fill(city);
        await this.selectFromDropdownByText(this.state, state);
        await this.selectFromDropdownByIndex(this.maximumDistance, maximumDistance);
        await this.selectFromDropdownByValue(this.numberOfResults, numberOfResults);
    }

    async search() {
        await this.searchButton.click();
    }

    async searchWithOnlyAdditionalCredentials(dentistLastName: string) {
        await this.dentistLastName.fill(dentistLastName);
    }

    async searchWithEmptyCredentials() {
        await this.searchButton.click();
    }

    async searchWithAllCredentials(zipCode: string, city: string, state: string, maximumDistance: number, numberOfResults: string, dentistLastName: string): Promise<EPODentistResultPage> {
        await this.searchWithBasicCredentials(zipCode, city, state, maximumDistance, numberOfResults);
        await this.searchWithOnlyAdditionalCredentials(dentistLastName);
        await this.search();
        return new EPODentistResultPage(this.page);
    }

    async getErrorMessage1(): Promise<string> {
        await this.waitForElementToAppear(this.errorMessage1);
        return await this.errorMessage1.innerText();
    }

    async getErrorMessage2(): Promise<string> {
        await this.waitForElementToAppear(this.errorMessage2);
        return await this.errorMessage2.innerText();
    }

    async getErrorMessage3(): Promise<string> {
        await this.waitForElementToAppear(this.errorMessage3);
        return await this.errorMessage3.innerText();
    }
}
