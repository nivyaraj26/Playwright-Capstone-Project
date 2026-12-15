
const { test, expect } = require('../tests/fixtures/test-fixtures');
const testData = require('../test-data/testData.json');

test('End-to-End: Login, Shopping and Logout', async ({
    loginUtils,
    shoppingUtils,
    shoppingPage,homeUtils}) => {

    // Login
    const loginResult = await loginUtils.loginFlow(
        testData.login.username,
        testData.login.password
    );

    expect(loginResult).toBe(true);
    console.log('Login successful');


    // Navigate to homepage
    await homeUtils.navigateToHomePage();

    // Verify homepage title
    const title = await homeUtils.getPageTitle();

    console.log('Page Title:', title);

    expect(title).toContain(testData.homepage.expectedTitle);

    // Verify homepage is visible
    await homeUtils.verifyHomePageIsVisible();

    // Verify Explore button
    const exploreButtonVisible = await homeUtils.verifyExploreButtonIsVisible();

    console.log('Explore Button Visible:', exploreButtonVisible);

    expect(exploreButtonVisible).toBe(true);

    // Click Explore button
    await homeUtils.clickExploreButton();

    // Verify navigation to Form Elements section
    const sectionTitle = await homeUtils.getFormsSectionTitle();

    console.log('Section Title:', sectionTitle);

    expect(sectionTitle.trim()).toBe('Form Elements');

    // Verify Form Elements section is in viewport
    const sectionInViewport = await homeUtils.verifyFormsSectionIsInViewport();

    console.log('Form Elements Section In Viewport:', sectionInViewport);

    expect(sectionInViewport).toBe(true);


    // Shopping
    const orderId = await shoppingUtils.shoppingflow(
        testData.shopping.shipping,
        testData.shopping.payment
    );

    // Verify order
    await expect(shoppingPage.successmsg).toBeVisible();
    await expect(shoppingPage.orderid).toBeVisible();

    expect(orderId).not.toBe('');

    console.log('Order placed item:', testData.shopping.productName);
    console.log('Order placed successfully:', orderId);


    // Continue Shopping
    await shoppingUtils.continueShopping();

    // Logout
    const logoutResult = await loginUtils.logoutFlow();

    expect(logoutResult).toBe(true);
    console.log('Logout successful');

});
