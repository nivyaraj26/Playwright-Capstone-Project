
class HomePage {

    constructor(page) {
        this.page = page;

        // Homepage locators
        this.homePageBody = page.locator('body');

        // Explore button
        this.exploreButton = page.getByTestId('explore-tour-btn');

        // First section - Form Elements
        this.formsSection = page.locator('#formsHeader');
        this.formsSectionTitle = page.locator('#formsTitle');
    }

}

module.exports = { HomePage };
