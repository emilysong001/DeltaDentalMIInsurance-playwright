import { Page, Locator } from "@playwright/test";
import { AbstractComponent } from "../abstractComponents/AbstractComponent";

export class RegisterPage extends AbstractComponent {
    readonly firstName: Locator;
    readonly firstNameLabel: Locator;
    readonly lastName: Locator;
    readonly lastNameLabel: Locator;
    readonly ssn: Locator;
    readonly ssnLabel: Locator;
    readonly dateOfBirth: Locator;
    readonly dateOfBirthLabel: Locator;
    readonly selectMemberTypeDropdown: Locator;
    readonly selectMemberTypeOptionSpouse: Locator;
    readonly selectMemberTypeLabel: Locator;
    readonly proceedToRegisterButton: Locator;
    readonly errorMessage: Locator;
    readonly alrtErrorMessage: Locator;
    readonly notMatchMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.firstName = page.locator("#firstName");
        this.firstNameLabel = page.getByText("First Name", { exact: true });
        this.lastName = page.locator("#lastName");
        this.lastNameLabel = page.getByText("Last Name", { exact: true });
        this.ssn = page.locator("#memberIdentifier");
        this.ssnLabel = page.getByText("Social Security Number or Member ID of Subscriber", { exact: true });
        this.dateOfBirth = page.locator("#dateOfBirth");
        this.dateOfBirthLabel = page.getByText("Date of Birth", { exact: true });
        this.selectMemberTypeDropdown = page.locator("#abde3102fb52-1");
        this.selectMemberTypeOptionSpouse = page.locator("#abde3102fb52-1 span:has-text('Spouse')");
        this.selectMemberTypeLabel = page.getByText("Select Member Type", { exact: true });
        this.proceedToRegisterButton = page.locator("#memvalidationBtn1");
        this.errorMessage = page.locator(".api-error-mesg");
        this.alrtErrorMessage = page.locator("(//div[@class='alert alert-danger'])[1]");
        this.notMatchMessage = page.locator(".api-error-mesg li");
    }

    async registerNewAccountWithInvalidInformation(fName: string, lName: string, ssn: string, dob: string) {
        await this.firstName.fill(fName);
        await this.lastName.fill(lName);
        await this.ssn.fill(ssn);
        await this.dateOfBirth.fill(dob);
        await this.proceedToRegisterButton.click();
    }

    async registerNewAccountWithEmptyInformation() {
        await this.proceedToRegisterButton.click();
    }

    async getAlertErrorMessage(): Promise<string> {
        await this.waitForElementToAppear(this.alrtErrorMessage);
        return await this.alrtErrorMessage.innerText();
    }

    async getErrorMessage(): Promise<string> {
        await this.waitForElementToAppear(this.errorMessage);
        return await this.errorMessage.innerText();
    }

    async getNotMatchMessage(): Promise<string> {
        await this.waitForElementToAppear(this.notMatchMessage);
        return await this.notMatchMessage.innerText();
    }

    async loadingRegisterPage() {
        await this.waitForElementToAppear(this.firstName);
    }
}
