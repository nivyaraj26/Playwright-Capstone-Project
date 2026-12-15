
const { test, expect } = require('./fixtures/test-fixtures');

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASE_URL);
});


test('Verify Fetch API Data', async ({ advancedScenariosUtils }) => {
    const result = await advancedScenariosUtils.verifyFetchAPI();

    console.log('API Result:', result);

    expect(result.resultUpdated).toBe(true);
});


