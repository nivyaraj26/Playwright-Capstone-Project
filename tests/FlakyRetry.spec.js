
const { test, expect } = require('./fixtures/test-fixtures');

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASE_URL);
});



test('Verify Delayed Button', async ({ flakyRetryUtils }) => {
    const result = await flakyRetryUtils.verifyDelayedButton();
    expect(result.buttonVisible).toBe(true);
    expect(result.buttonText).toBe('Click Me!');
    expect(result.clicked).toBe(true);
});


