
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
    }

    // Get first section heading
    async getFormsSectionTitle() {
        return await this.homePage.formsSectionTitle.textContent();
    }

    // Check whether first section is visible in viewport
    async verifyFormsSectionIsInViewport() {
        return await this.homePage.formsSection.evaluate(element => {
            const rect = element.getBoundingClientRect();

            return rect.top >= 0 &&
                   rect.top < window.innerHeight;
        });
    }

}

module.exports = { HomeUtils };
