class NavigationPage {
    constructor(page) {
        this.page = page;

        this.themeToggle = page.getByTestId('theme-toggle');
    }
}

module.exports = { NavigationPage };