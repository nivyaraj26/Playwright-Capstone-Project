
class AdvancedScenariosUtils {
    constructor(advancedScenariosPage) {
        this.advancedScenariosPage = advancedScenariosPage;
    }

    //  API Fetch
    async verifyFetchAPI() {
        const page = this.advancedScenariosPage.page;

        const initialText =
            await this.advancedScenariosPage.apiResult.innerText();

            await this.advancedScenariosPage.fetchDataButton.click();

            await page.waitForFunction(
                (initial) => {
                    const element = document.querySelector(
                        '[data-testid="api-result"]'
                    );

                    return element &&
                        element.textContent.trim() !== initial.trim() &&
                        !element.textContent.includes('Click to fetch data...');
                },
                initialText,
                { timeout: 20000 }
            );

        const finalText =
            await this.advancedScenariosPage.apiResult.innerText();

        return {
            initialText,
            finalText,
            resultUpdated: finalText.trim() !== initialText.trim()
        };
    }

    
}

module.exports = { AdvancedScenariosUtils };
