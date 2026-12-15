class CounterUtils {
    constructor(counterPage) {
        this.counterPage = counterPage;
    }

    async verifyCounter() {
        const page = this.counterPage;

        // Initial Value
        const initialValue = Number(await page.counterValue.innerText());

        // Increment
        await page.incrementBtn.click();
        const afterIncrement = Number(await page.counterValue.innerText());

        // Decrement
        await page.decrementBtn.click();
        const afterDecrement = Number(await page.counterValue.innerText());

        // Increment twice
        await page.incrementBtn.click();
        await page.incrementBtn.click();
        const beforeReset = Number(await page.counterValue.innerText());

        // Reset
        await page.resetCounterBtn.click();
        const afterReset = Number(await page.counterValue.innerText());

        return {
            initialValue,
            afterIncrement,
            afterDecrement,
            beforeReset,
            afterReset
        };
    }

    async verifyTimer() {
        const page = this.counterPage;

        const initialTime = await page.timerDisplay.innerText();

        // Start Timer
        await page.startTimerBtn.click();
        await page.page.waitForTimeout(2500);
        const afterStart = await page.timerDisplay.innerText();

        // Stop Timer
        await page.stopTimerBtn.click();
        const afterStop = await page.timerDisplay.innerText();

        // Check whether timer remains stopped
        await page.page.waitForTimeout(1500);
        const afterWaiting = await page.timerDisplay.innerText();

        // Reset Timer
        await page.resetTimerBtn.click();
        const afterReset = await page.timerDisplay.innerText();

        return {
            initialTime,
            afterStart,
            afterStop,
            afterWaiting,
            afterReset
        };
    }

}

module.exports = { CounterUtils };