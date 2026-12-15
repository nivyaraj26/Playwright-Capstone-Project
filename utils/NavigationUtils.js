class NavigationUtils {
    constructor(navigationPage) {
        this.navigationPage = navigationPage;
        this.page = navigationPage.page;
    }

    async verifyThemeToggleVisible() {
    return await this.navigationPage.themeToggle.isVisible();
    }

    async getCurrentTheme() {
        return await this.page.locator('html')
            .getAttribute('data-theme');
    }

    async toggleTheme() {
        await this.navigationPage.themeToggle.click();
    }
        
}

module.exports = { NavigationUtils };