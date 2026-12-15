
const { test, expect } = require('./fixtures/test-fixtures');

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASE_URL);
});

test('Verify GET Fetch Users API', async ({ networkAPIUtils }) => {
    const result = await networkAPIUtils.verifyFetchUsersAPI();

    expect(result.status).toBe(200);
    expect(result.successful).toBe(true);
    expect(result.resultText).toContain('Test User');
});

test('Verify POST Submit Data API', async ({ networkAPIUtils }) => {
    const result = await networkAPIUtils.verifySubmitPostAPI();

    expect(result.method).toBe('POST');
    expect(result.requestBody).toContain('Playwright Test Post');
    expect(result.resultText).toContain('Playwright Test Post');
});


test('Verify Different HTTP Error Responses', async ({ networkAPIUtils }) => {
    const results = await networkAPIUtils.verifyErrorResponses();

    expect(results).toHaveLength(5);

    for (const result of results) {
        expect(result.resultDisplayed).toBe(true);
    }
});
