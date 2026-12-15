
class LocatorsPage {
    constructor(page) {
        this.page = page;

        // Page heading
        this.pageHeading = page.getByRole('heading', {
            name: 'Master the Built-in Locators',
            level: 1
        });

        // Locator section headings
        this.roleHeading = page.getByRole('heading', {
            name: 'page.getByRole()'
        });

        this.textHeading = page.getByRole('heading', {
            name: 'page.getByText()'
        });

        this.labelHeading = page.getByRole('heading', {
            name: 'page.getByLabel()'
        });

        this.placeholderHeading = page.getByRole('heading', {
            name: 'page.getByPlaceholder()'
        });

        this.altTextHeading = page.getByRole('heading', {
            name: 'page.getByAltText()'
        });

        this.titleHeading = page.getByRole('heading', {
            name: 'page.getByTitle()'
        });

        this.testIdHeading = page.getByRole('heading', {
            name: 'page.getByTestId()'
        });

        this.roleMapHeading = page.getByRole('heading', {
            name: 'HTML Element ↔ ARIA Role Map'
        });

        // Navigation links
        this.roleNav = page.getByRole('link', {
            name: 'getByRole()'
        });

        this.textNav = page.getByRole('link', {
            name: 'getByText()'
        });

        this.labelNav = page.getByRole('link', {
            name: 'getByLabel()'
        });

        this.placeholderNav = page.getByRole('link', {
            name: 'getByPlaceholder()'
        });

        this.altTextNav = page.getByRole('link', {
            name: 'getByAltText()'
        });

        this.titleNav = page.getByRole('link', {
            name: 'getByTitle()'
        });

        this.testIdNav = page.getByRole('link', {
            name: 'getByTestId()'
        });

        this.roleMapNav = page.getByRole('link', {
            name: 'Element ↔ Role Map'
        });
    }

}

module.exports = { LocatorsPage };
