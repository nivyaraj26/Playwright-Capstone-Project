
class DataTablesUtils {
    constructor(dataTablesPage) {
        this.dataTablesPage = dataTablesPage;
    }

    // USER MANAGEMENT TABLE

    async getTableDetails() {
        const page = this.dataTablesPage.page;


        return {
            tableCount: await this.dataTablesPage.userManagementSection.count(),
            headers: await this.dataTablesPage.tableHeaders.allTextContents(),
            totalRows: await this.dataTablesPage.rows.count()
        };
    }

    async getAllUserRecords() { 
        const rows = this.dataTablesPage.rows;
        const rowCount = await rows.count();

        const allRecords = [];

        for (let i = 0; i < rowCount; i++) {
            const cells = await rows.nth(i)
                .locator('td')
                .allTextContents();

            allRecords.push(cells.map(cell => cell.trim()));
        }

        return allRecords;
    }

    async getUserById(userId) {
        const rows = this.dataTablesPage.rows;
        const rowCount = await rows.count();

        for (let i = 0; i < rowCount; i++) {
            const row = rows.nth(i);

            const id = (await row.locator('td').nth(1).textContent()).trim();

            if (id === String(userId)) {
                const rowData = await row.locator('td').allTextContents();

                return rowData.map(cell => cell.trim());
            }
        }

        return null;
    }

    async getUsersByCondition(status) {
        const page = this.dataTablesPage.page;
        const pageButtons = this.dataTablesPage.pageButtons;
        const rows = this.dataTablesPage.rows;

        const matchedUsers = [];

        const totalPages = await pageButtons.count();

        for (let pageNo = 0; pageNo < totalPages; pageNo++) {

            await pageButtons.nth(pageNo).click();

            const rowCount = await rows.count();

            for (let i = 0; i < rowCount; i++) {
                const cells = rows.nth(i).locator('td');

                const userStatus = (
                    await cells.nth(5).innerText()
                ).trim();

                if (userStatus.toLowerCase() === status.toLowerCase()) {
                    const rowData = await cells.allTextContents();

                    matchedUsers.push(
                        rowData.map(cell => cell.trim())
                    );
                }
            }
        }

        if (totalPages > 0) {
            await pageButtons.first().click();
        }

        return matchedUsers;
    }

    async searchUser(searchText) {
        const searchBox = this.dataTablesPage.searchBox;
        const rows = this.dataTablesPage.rows;

        await searchBox.fill(searchText);

        const searchResults = [];

        const rowCount = await rows.count();

        for (let i = 0; i < rowCount; i++) {
            const row = rows.nth(i);
            const rowText = await row.innerText();

            if (rowText.toLowerCase().includes(searchText.toLowerCase())) {
                const rowData = await row.locator('td').allTextContents();

                searchResults.push(
                    rowData.map(cell => cell.trim())
                );
            }
        }

        await searchBox.fill('');

        return searchResults;
    }

    async addUser(name, email, role) {
        const page = this.dataTablesPage.page;

        await this.dataTablesPage.addUserBtn.click();

        await this.dataTablesPage.nameInput.fill(name);
        await this.dataTablesPage.emailInput.fill(email);

        await this.dataTablesPage.roleDropdown.selectOption(role);

        await this.dataTablesPage.confirmbtn.click();

        let userFound = false;

        const nextButton = this.dataTablesPage.nextButton;

        while (true) {
            const rows = this.dataTablesPage.rows;
            const rowCount = await rows.count();

            for (let i = 0; i < rowCount; i++) {
                const userName = (
                    await rows.nth(i).locator('td').nth(2).textContent()
                ).trim();

                if (userName === name) {
                    userFound = true;
                    break;
                }
            }

            if (userFound) {
                break;
            }

            if (await nextButton.isDisabled()) {
                break;
            }

            await nextButton.click();
        }

        return userFound;
    }


    // INLINE EDITABLE TABLE

    async editProductName(oldName, newName) {
        const page = this.dataTablesPage.page;

        const productName = this.dataTablesPage.inlineTable
            .locator('tbody tr')
            .filter({ hasText: oldName })
            .locator('td')
            .nth(0);

        await productName.click();

        await page.keyboard.press('Control+A');
        await page.keyboard.type(newName);

        const updatedProduct = this.dataTablesPage.inlineTable
            .locator('tbody tr')
            .filter({ hasText: newName })
            .locator('td')
            .first();

        return await updatedProduct.textContent();
    }

    async editProductDetails(productName, newPrice, newQuantity) {
        const page = this.dataTablesPage.page;

        const row = this.dataTablesPage.inlineTable
            .locator('tbody tr')
            .filter({ hasText: productName });

        // Edit Price
        const priceCell = row.locator('td').nth(1);

        await priceCell.click();

        await page.keyboard.press('Control+A');
        await page.keyboard.type(String(newPrice));

        // Edit Quantity
        const quantityCell = row.locator('td').nth(2);

        await quantityCell.click();

        await page.keyboard.press('Control+A');
        await page.keyboard.type(String(newQuantity));

        // Row Total
        const expectedRowTotal = Number(newPrice) * Number(newQuantity);

        const totalCell = row.locator('td').nth(3);

        const actualRowTotal = await totalCell.textContent();

        // Grand Total
        const totalCells = await this.dataTablesPage.inlineTable
            .locator('tbody tr td:nth-child(4)')
            .allTextContents();

        const expectedGrandTotal = totalCells.reduce((sum, value) => {
            return sum + Number(value.replace(/[$,]/g, '').trim());
        }, 0);

        const grandTotal = this.dataTablesPage.inlineTable.locator('tfoot');

        const actualGrandTotal = await grandTotal.textContent();

        return {
            expectedRowTotal,
            actualRowTotal: actualRowTotal.trim(),
            expectedGrandTotal,
            actualGrandTotal: actualGrandTotal.trim()
        };
    }


}
module.exports = { DataTablesUtils };
