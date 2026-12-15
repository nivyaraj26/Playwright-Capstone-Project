
class ShadowDOMPage {
    constructor(page) {
        this.page = page;



        // Shadow Hosts
        this.shadowHost = page.getByTestId('shadow-host');
        this.nestedShadowHost = page.getByTestId('nested-shadow-host');

        // First Shadow DOM elements
        this.shadowInput = this.shadowHost.getByTestId('shadow-input');
        this.shadowButton = this.shadowHost.getByTestId('shadow-button');
        this.shadowResult = this.shadowHost.getByTestId('shadow-result');

        // Nested Shadow DOM
        this.innerShadowHost = this.nestedShadowHost.locator('#innerHost');
        this.innerShadowButton = this.innerShadowHost.getByTestId('inner-shadow-button');
        this.innerShadowResult = this.innerShadowHost.getByTestId('inner-shadow-result');
    }
}

module.exports = { ShadowDOMPage };
