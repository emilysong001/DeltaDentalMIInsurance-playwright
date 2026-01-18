import { test, expect } from '@playwright/test';
import { LandingPage } from '../page-objects/LandingPage';
import { FindDentistPage } from '../page-objects/FindDentistPage';
import { EPODentistPage } from '../page-objects/EPODentistPage';

test.describe('Search EPO Dentist', () => {
    let landingPage: LandingPage;
    let findDentistPage: FindDentistPage;
    let epoDentistPage: EPODentistPage;

    test.beforeEach(async ({ page }) => {
        landingPage = new LandingPage(page);
        await landingPage.goTo();
        findDentistPage = await landingPage.goToFindADentistPage();
        epoDentistPage = await findDentistPage.goToEPOPage();
        await epoDentistPage.loadingEPODentistPage();
    });

    test('search EPO dentist with empty information', async () => {
        await epoDentistPage.searchWithEmptyCredentials();
        await expect(await epoDentistPage.getErrorMessage1()).toBe("To serach by location, a Zip code must be provided.");
        await expect(await epoDentistPage.getErrorMessage2()).toBe("To search by Name, a State must be provided.");
        await expect(await epoDentistPage.getErrorMessage3()).toBe("Please correct invalid fields");
    });

    const searchCredentials = [
        { zipCode: "48375", city: "Novi", state: "Michigan", maximumDistance: 5, numberOfResults: "50" },
        { zipCode: "48374", city: "Farmington", state: "Michigan", maximumDistance: 3, numberOfResults: "100" },
        { zipCode: " ", city: "Novi", state: "Michigan", maximumDistance: 5, numberOfResults: "50" },
    ];

    for (const credentials of searchCredentials) {
        test(`search EPO dentist with basic information: ${credentials.zipCode}`, async () => {
            await epoDentistPage.searchWithBasicCredentials(credentials.zipCode, credentials.city, credentials.state, credentials.maximumDistance, credentials.numberOfResults);
            await epoDentistPage.search();
            await expect(await epoDentistPage.getErrorMessage1()).toBe("To search by address, a provider last name must be provided");
            await expect(await epoDentistPage.getErrorMessage2()).toBe("Please correct invalid fields");
        });
    }

    const dentistNameCredentials = [
        { dentistLastName: "Lin" },
        { dentistLastName: "Song" }
    ];

    for (const credentials of dentistNameCredentials) {
        test(`search EPO dentist with only dentist name: ${credentials.dentistLastName}`, async () => {
            await epoDentistPage.searchWithOnlyAdditionalCredentials(credentials.dentistLastName);
            await epoDentistPage.search();
            await expect(await epoDentistPage.getErrorMessage1()).toBe("To search by Name, a State must be provided.");
            await expect(await epoDentistPage.getErrorMessage2()).toBe("Please correct invalid fields");
        });
    }

    test('search EPO dentist with all information', async () => {
        const epoDentistResultPage = await epoDentistPage.searchWithAllCredentials("48375", "Novi", "Michigan", 4, "50", "Lin");
        await epoDentistResultPage.loadingEPODentistResultPage();
        await expect(epoDentistResultPage.searchResults).toHaveText("Delta Dental EPO Dentist Search Results");
    });
});
