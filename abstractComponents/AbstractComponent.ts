import {Page, Locator} from "@playwright/test";

export class AbstractComponent {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async enterText(locator: Locator, value: string) {
        await locator.fill(value);
    }

    async waitForElementToAppear(locator: Locator) {
        await locator.waitFor({state: "visible"});
    }

    async waitForElementToDisappear(locator: Locator) {
        await locator.waitFor({state: "hidden"});
    }

    async selectFromDropdownByText(locator: Locator, text: string) {
        await locator.selectOption({label: text});
    }

    async selectFromDropdownByIndex(locator: Locator, index: number) {
        await locator.selectOption({index: index});
    }

    async selectFromDropdownByValue(locator: Locator, value: string) {
        await locator.selectOption({value: value});
    }
}
