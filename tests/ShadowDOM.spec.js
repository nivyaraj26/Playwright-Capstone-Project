
const { test, expect } = require('././fixtures/test-fixtures');

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASE_URL);
});

test('Verify Shadow DOM Interaction', async ({ shadowDOMUtils}) => {

    const result = await shadowDOMUtils.verifyShadowDOMInteraction();

    expect(result.resultText).not.toBe('');
});



test('Verify Nested Shadow DOM Interaction', async ({ shadowDOMUtils}) => {

   const result = await shadowDOMUtils.verifyNestedShadowDOMInteraction();

    expect(result.resultText).not.toBe('');
});
