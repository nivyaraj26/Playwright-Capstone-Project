
const { test, expect } = require('../tests/fixtures/test-fixtures');
const testData = require('../test-data/testData.json');

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASE_URL);
});

// USER MANAGEMENT TABLE

test('Verify Data Tables', async ({ dataTablesPage, dataTablesUtils }) => {

    // Get Table Details 
    const tableDetails = await dataTablesUtils.getTableDetails();

    console.log('Table Count:', tableDetails.tableCount);
    console.log('Table Headers:', tableDetails.headers);
    console.log('Total Rows:', tableDetails.totalRows);

    // Assertions
    expect(tableDetails.tableCount).toBeGreaterThan(0);
    expect(tableDetails.headers.length).toBeGreaterThan(0);
    expect(tableDetails.totalRows).toBeGreaterThan(0);

    // Get All User Records
    const allRecords = await dataTablesUtils.getAllUserRecords();

    console.log('All User Records:', allRecords);

    // Get User By ID
    const userData = await dataTablesUtils.getUserById(
        testData.Table.userId
    );

    expect(userData).not.toBeNull();

    expect(userData[1]).toBe(String(testData.Table.userId));
    expect(userData[2]).toBe(testData.Table.expectedUser.name);
    expect(userData[3]).toBe(testData.Table.expectedUser.email);
    expect(userData[4]).toBe(testData.Table.expectedUser.role);
    expect(userData[5]).toBe(testData.Table.expectedUser.status);

    console.log('User Found:', userData);
    console.log('User details verified successfully');

    // Filter Users By Status
    const activeUsers = await dataTablesUtils.getUsersByCondition('active');

    console.log('Matching Users:', activeUsers);
    console.log('Total Matching Users:', activeUsers.length);

    expect(activeUsers.length).toBeGreaterThan(0);

    for (const user of activeUsers) {
        expect(user[5].toLowerCase()).toBe('active');
    }

    // Search User
    const searchResults = await dataTablesUtils.searchUser('Ivan');

    console.log('Search Results:', searchResults);
    console.log('Total Search Results:', searchResults.length);

    expect(searchResults.length).toBeGreaterThan(0);

    for (const user of searchResults) {
        expect(user.join(' ').toLowerCase()).toContain('ivan');
    }
});


// ADD NEW USER

test('Add New User', async ({ dataTablesUtils }) => {

    const user = testData.Table.newUser;

    const userFound = await dataTablesUtils.addUser(
        user.name,
        user.email,
        user.role
    );

    console.log('User Added:', user.name);
    console.log('User Found in Table:', userFound);

    expect(userFound).toBeTruthy();
});


// INLINE EDITABLE TABLE

test('Verify Inline Editable Tables', async ({ dataTablesUtils }) => {

    // Edit Product Name
    const updatedProduct = await dataTablesUtils.editProductName(
        testData.inlineTable.oldName,
        testData.inlineTable.newName
    );

    console.log('Updated Product Name:', updatedProduct);

    expect(updatedProduct.trim()).toBe(testData.inlineTable.newName);

    // Edit Product Price and Quantity
    const result = await dataTablesUtils.editProductDetails(
        testData.ProductDetails.productName,
        testData.ProductDetails.newPrice,
        testData.ProductDetails.newQuantity
    );

    console.log('Expected Row Total:', result.expectedRowTotal);
    console.log('Actual Row Total:', result.actualRowTotal);

    // Row Total Assertion
    expect(result.actualRowTotal).toContain(
        result.expectedRowTotal.toLocaleString('en-US')
    );

    console.log('Expected Grand Total:', result.expectedGrandTotal);
    console.log('Actual Grand Total:', result.actualGrandTotal);

    // Grand Total Assertion
    expect(result.actualGrandTotal).toContain(
        result.expectedGrandTotal.toLocaleString('en-US')
    );
});


