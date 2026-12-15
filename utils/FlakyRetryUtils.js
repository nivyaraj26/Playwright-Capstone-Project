

class FlakyRetryUtils {
    constructor(flakyRetryPage) {
        this.flakyRetryPage = flakyRetryPage;
    }

    

    // Verify Delayed Button
    async verifyDelayedButton() {
        const page = this.flakyRetryPage;

        await page.delayedButtonCard.scrollIntoViewIfNeeded();

        // Click Spawn Button
        await page.spawnDelayedButton.click();

        // Wait for the dynamically created button
        await page.spawnedButton.waitFor({
            state: 'visible',
            timeout: 10000
        });

        const buttonVisible = await page.spawnedButton.isVisible();
        const buttonText = await page.spawnedButton.innerText();

        console.log('Spawned Button Visible:', buttonVisible);
        console.log('Spawned Button Text:', buttonText);

        // Click the newly appeared button
        await page.spawnedButton.click();

        return {
            buttonVisible,
            buttonText,
            clicked: true
        };
    }

    

       
}

module.exports = { FlakyRetryUtils };
