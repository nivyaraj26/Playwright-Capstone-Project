
const { test, expect } = require('./fixtures/test-fixtures');

test.describe('Playwright Built-in Locators', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/locators.html');
    });

    // 1. Page Navigation
    test('Verify Locators page navigation', async ({ page }) => {

        await expect(page).toHaveURL(/locators\.html/);

        console.log('Locators page navigation verified');
    });

    // 2. getByRole
    test('Verify getByRole locator', async ({ locatorsUtils }) => {

        const result = await locatorsUtils.verifyGetByRole();

        expect(result.submitButtonVisible).toBe(true);
        expect(result.headingVisible).toBe(true);
        expect(result.fullNameVisible).toBe(true);
        expect(result.subscribeVisible).toBe(true);
        expect(result.expressShippingVisible).toBe(true);

        expect(result.fullNameValue).toBe('Ada Lovelace');
        expect(result.subscribeChecked).toBe(true);
        expect(result.expressShippingChecked).toBe(true);

        console.log('getByRole locator verified');
    });

    // 3. getByText
    test('Verify getByText locator', async ({ locatorsUtils }) => {

        const result = await locatorsUtils.verifyGetByText();

        expect(result.welcomeVisible).toBe(true);
        expect(result.exactDeleteVisible).toBe(true);
        expect(result.priceVisible).toBe(true);
        expect(result.premiumPlanVisible).toBe(true);
        expect(result.premiumPlanCount).toBe(1);

        console.log('getByText locator verified');
    });

    // 4. getByLabel
    test('Verify getByLabel locator', async ({ locatorsUtils }) => {

        const result = await locatorsUtils.verifyGetByLabel();

        expect(result.emailValue).toBe('user@example.com');
        expect(result.rememberMeChecked).toBe(true);
        expect(result.cardNumberVisible).toBe(true);
        expect(result.passwordVisible).toBe(true);

        console.log('getByLabel locator verified');
    });

    // 5. getByPlaceholder
    test('Verify getByPlaceholder locator', async ({ locatorsUtils }) => {

        const result = await locatorsUtils.verifyGetByPlaceholder();

        expect(result.searchValue).toBe('locators');
        expect(result.commentValue).toBe('Great work!');
        expect(result.emailValue).toBe('a@b.com');

        console.log('getByPlaceholder locator verified');
    });

    // 6. getByAltText
    test('Verify getByAltText locator', async ({ locatorsUtils }) => {

        const result = await locatorsUtils.verifyGetByAltText();

        expect(result.mountainVisible).toBe(true);
        expect(result.productVisible).toBe(true);
        expect(result.avatarCount).toBeGreaterThan(0);

        console.log('getByAltText locator verified');
    });

    // 7. getByTitle
    test('Verify getByTitle locator', async ({ locatorsUtils }) => {

        const result = await locatorsUtils.verifyGetByTitle();

        expect(result.closeDialogVisible).toBe(true);
        expect(result.verifiedAccountVisible).toBe(true);
        expect(result.settingsVisible).toBe(true);

        console.log('getByTitle locator verified');
    });

    // 8. getByTestId
    test('Verify getByTestId locator', async ({ locatorsUtils }) => {

        const result = await locatorsUtils.verifyGetByTestId();

        expect(result.checkoutVisible).toBe(true);
        expect(result.productCardVisible).toBe(true);
        expect(result.addButtonVisible).toBe(true);
        expect(result.customElementVisible).toBe(true);

        console.log('getByTestId locator verified');
    });

    // 9. HTML Element and ARIA Role Map
    test('Verify HTML Element and ARIA Role Map', async ({ locatorsUtils }) => {

        const result = await locatorsUtils.verifyRoleMap();

        expect(result.headingVisible).toBe(true);
        expect(result.htmlHeaderVisible).toBe(true);
        expect(result.ariaHeaderVisible).toBe(true);
        expect(result.usageHeaderVisible).toBe(true);

        console.log('HTML Element and ARIA Role Map verified');
    });

});
