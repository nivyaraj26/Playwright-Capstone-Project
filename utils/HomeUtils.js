
class HomeUtils {

    constructor(homePage) {
        this.homePage = homePage;
        this.page = homePage.page;
    }

    // Navigate to homepage
    async navigateToHomePage() {
        await this.page.goto('/');
    }

    // Get page title
    async getPageTitle() {
        return await this.page.title();
    } 

    // Verify homepage is visible
    async verifyHomePageIsVisible() {
        await this.homePage.homePageBody.waitFor({
            state: 'visible'
        });
    }

    // Check Explore button visibility
    async verifyExploreButtonIsVisible() {
        return await this.homePage.exploreButton.isVisible();
    }

    // Click Explore button
    async clickExploreButton() {
        await this.homePage.exploreButton.click();

        // Wait until the Forms section is brought into view
        await this.homePage.formsSection.waitFor({
            state: 'visible'
        });

        await this.homePage.formsSection.evaluate(element => {
            element.scrollIntoView({
                behavior: 'instant',
                block: 'start'
            });
        });
    }

    // Check whether Forms section is visible in viewport
    async verifyFormsSectionIsInViewport() {
        return await this.homePage.formsSection.evaluate(element => {
            const rect = element.getBoundingClientRect();

            return rect.bottom > 0 &&
                rect.top < window.innerHeight;
        });
    }

    // Get first section heading
    async getFormsSectionTitle() {
        return await this.homePage.formsSectionTitle.textContent();
    }

    

}

module.exports = { HomeUtils };
