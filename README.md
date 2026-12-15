# Playwright Capstone Project

An end-to-end test automation framework built using **Playwright, JavaScript, and Page Object Model (POM)**. This project demonstrates UI automation, reusable test utilities, test data management, browser interactions, API testing, and Allure reporting.

## Project Overview

This project covers different web application testing scenarios using Playwright. It follows a structured framework design to improve code reusability, maintainability, and test organization.

## Technologies Used

- Playwright
- JavaScript
- Node.js
- Page Object Model (POM)
- JSON Test Data
- Environment Variables (.env)
- Playwright Fixtures
- Allure Reporting
- GitHub Actions
- Git and GitHub

## Project Structure

```text
Capstone Project/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── allure-report/
│
├── test-data/
│   ├── Sample1.png
│   ├── Sample2.png
│   └── testData.json
│
├── tests/
│   ├── fixtures/
│   ├── pages/
│   ├── AdvancedScenarios.spec.js
│   ├── EndtoEnd.spec.js
│   ├── FormElements.spec.js
│   ├── FramesWindows.spec.js
│   ├── Locators.spec.js
│   ├── ModalsAlerts.spec.js
│   ├── Navigation.spec.js
│   ├── NetworkAPI.spec.js
│   ├── ShadowDOM.spec.js
│   └── ...
│
├── utils/
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

## Framework Design

### 1. Page Object Model (POM)

Page classes maintain the locators for individual application pages.

### 2. Utility Classes

Reusable methods and common actions are maintained separately to avoid code duplication.

### 3. Test Specifications

Spec files contain test execution flow, method calls, and assertions.

### 4. Test Data Management

JSON files are used to maintain reusable test data.

### 5. Fixtures

Custom Playwright fixtures support reusable test setup and configuration.

### 6. Environment Configuration

Environment variables are used to manage configuration such as the application base URL.

## Test Scenarios Covered

- Locators and element validation
- Form elements and input handling
- Mouse and keyboard interactions
- Alerts, dialogs, and modals
- Frames and multiple windows
- Navigation and URL validation
- Shadow DOM
- Network and API testing
- File uploads and downloads
- Custom date picker
- Multi-step wizard
- Data tables
- End-to-end shopping workflow
- Retry and flaky test handling
- Advanced browser interactions

## Installation

Clone the repository:

```bash
git clone https://github.com/nivyaraj26/Playwright-Capstone-Project.git
```

Navigate to the project:

```bash
cd Playwright-Capstone-Project
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Create a `.env` file in the project root and configure the required environment variables, including the application base URL.

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/Locators.spec.js
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
```

## Allure Reporting

This project integrates Allure Reporting for test execution analysis.

Generate the Allure report:

```bash
npx allure generate allure-results --clean -o allure-report
```

Open the report:

```bash
npx allure open allure-report
```

The report includes:

- Test execution status
- Passed and failed test cases
- Execution details
- Screenshots and attachments
- Video recordings, where captured
- Playwright traces, where captured

The generated HTML report is included in the repository under `allure-report/`.

## GitHub Actions

The project includes a GitHub Actions workflow under:

```text
.github/workflows/playwright.yml
```

This workflow is configured to support automated Playwright test execution through GitHub Actions.

## Repository

GitHub: https://github.com/nivyaraj26/Playwright-Capstone-Project

---
## Allure Test Report

This project integrates Allure Reporting to provide detailed test execution results, including test status, screenshots, videos, and Playwright traces.

### Overview Dashboard
![Allure Overview](screenshots/allure-overview.png)

### Test Suites
![Allure Suites](screenshots/allure-suites.png)

### Execution Graphs
![Allure Graphs](screenshots/allure-graphs.png)

### Viewing the Report

The Allure HTML report is generated automatically through GitHub Actions and uploaded as a downloadable workflow artifact.

1. Navigate to the repository's **Actions** tab.
2. Open the latest Playwright Tests workflow run.
3. Download the `allure-report` artifact.
4. Extract the downloaded ZIP file.
5. Open the report locally using:

```bash
npx allure open allure-report
```


**Author:** Nivya Raj

**Project:** Playwright Capstone Project