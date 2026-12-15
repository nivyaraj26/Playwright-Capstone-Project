
class ShadowDOMUtils {
    constructor(shadowDOMPage) {
        this.shadowDOMPage = shadowDOMPage;
    }

    
async verifyShadowDOMInteraction() {
    const page = this.shadowDOMPage;

    await page.page.locator('#shadow').scrollIntoViewIfNeeded();

    const inputValue = 'Playwright Shadow DOM Test';

    await page.shadowInput.fill(inputValue);
    await page.page.waitForTimeout(3000);
    await page.shadowButton.click();

    const resultText = await page.shadowResult.innerText();

    console.log('Input Value:', inputValue);
    console.log('Shadow DOM Result:', resultText);

    return {
        inputValue,
        resultText
    };
}


async verifyNestedShadowDOMInteraction() {
    const page = this.shadowDOMPage;

    await page.page.locator('#shadow').scrollIntoViewIfNeeded();

    // Click inner Shadow DOM button
    await page.innerShadowButton.click();

    // Wait for result
    await page.page.waitForTimeout(3000);

    const resultText = await page.innerShadowResult.innerText();

    console.log('Nested Shadow DOM Result:', resultText);

    return {
        resultText
    };
}



}

module.exports = { ShadowDOMUtils };
