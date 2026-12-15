
class DataTablesPage {
    constructor(page) {
        this.page = page;

        // USER MANAGEMENT TABLE
        this.userManagementSection = page.locator('section').filter({ hasText: 'User Management' });
        this.userManagementTable = this.userManagementSection.locator('table').first();
        this.tableHeaders = this.userManagementTable.locator('thead th');
        this.rows = this.userManagementTable.locator('tbody tr');

        this.addUserBtn = page.locator('#addRowBtn');
        this.nameInput = page.getByPlaceholder('Full name');
        this.emailInput = page.getByPlaceholder('email@example.com');
        this.roleDropdown = page.locator('#newUserRole');
        this.confirmbtn = page.locator('#modalConfirm');
        this.searchBox = page.locator('.table-search-input');

        this.pageButtons = page.getByRole('button', {
            name: /^\d+$/,
            exact: true
        });

        this.nextButton = page.getByTestId('page-next');
        // INLINE EDITABLE TABLE
        this.inlineTable = page.getByTestId('editable-table-card');

    }
}

module.exports = { DataTablesPage };
