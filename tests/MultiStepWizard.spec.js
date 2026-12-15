
const { test, expect } = require('./fixtures/test-fixtures');


test('Verify Complete Multi-Step Wizard Submission', async ({ page,multiStepWizardUtils }) => {

    await page.goto(process.env.BASE_URL);

    const result = await multiStepWizardUtils.completeWizard();

    expect(result.reviewDisplayed).toBe(true);
    expect(result.submitted).toBe(true);
});
