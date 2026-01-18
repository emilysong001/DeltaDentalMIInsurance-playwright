# Playwright Test Automation for Delta Dental MI

This project contains automated tests for the Delta Dental of Michigan website, built using Playwright and TypeScript.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running Tests](#running-tests)
- [Project Structure](#project-structure)
- [Configuration](#configuration)

## Prerequisites

Before you begin, ensure you have the following installed:

-   [Node.js](https://nodejs.org/en/) (v14 or higher)
-   npm (comes with Node.js)

## Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd DeltaDentalMIInsurance-playwright
    ```
3.  **Install the dependencies:**
    ```bash
    npm install
    ```
4.  **Install Playwright browsers:**
    ```bash
    npx playwright install
    ```

## Running Tests

To run the tests, use the following command:

```bash
npm test
```

This will run the tests in headed mode, as configured in `playwright.config.ts`.

## Project Structure

The project follows the Page Object Model (POM) design pattern.

```
.
├── abstractComponents/  # Reusable UI components
│   └── AbstractComponent.ts
├── page-objects/        # Page Object classes
│   ├── EPODentistPage.ts
│   ├── EPODentistResultPage.ts
│   ├── FindDentistPage.ts
│   ├── LandingPage.ts
│   ├── LoginPage.ts
│   └── RegisterPage.ts
├── tests/               # Test files
│   ├── login-error-validation.spec.ts
│   ├── RegisterErrorValidation.spec.ts
│   ├── RegisterPageValidation.spec.ts
│   └── SearchEPODentist.spec.ts
├── package.json         # Project metadata and dependencies
├── playwright.config.ts # Playwright configuration
└── tsconfig.json        # TypeScript configuration
```

-   `tests/`: Contains the test scripts (`.spec.ts` files).
-   `page-objects/`: Contains the Page Object Models, which represent the pages of the application under test.
-   `abstractComponents/`: Contains reusable components that can be shared across different page objects.
-   `playwright.config.ts`: The main configuration file for Playwright.
-   `test-results/`: Contains test results, including traces and videos for failed tests.
-   `playwright-report/`: Contains the HTML report of the test execution.

## Configuration

The Playwright configuration is located in the `playwright.config.ts` file.

Key configurations:

-   `baseURL`: `https://www.deltadentalmi.com/`
-   `headless`: `false` (runs tests in a browser with a UI)
-   `screenshot`: `only-on-failure`
-   `video`: `retain-on-failure`
-   `trace`: `on` (records a trace for every test)
