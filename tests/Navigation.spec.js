const{test,expect}= require('./fixtures/test-fixtures')

test('Verify Light and Dark Mode Toggle', async ({navigationUtils,page}) => {

    // Step 1: Navigate to home page
    await page.goto(process.env.BASE_URL);

    // Step 2: Verify toggle button is visible
    const toggleVisible =await navigationUtils.verifyThemeToggleVisible();

    expect(toggleVisible).toBe(true);

    // Step 3: Verify initial theme is Light
    let currentTheme =await navigationUtils.getCurrentTheme();

    expect(currentTheme).toBe('light');

    // Step 4: Switch to Dark Mode
    await navigationUtils.toggleTheme();

    currentTheme =await navigationUtils.getCurrentTheme();

    expect(currentTheme).toBe('dark');

    // Step 5: Switch back to Light Mode
    await navigationUtils.toggleTheme();

    currentTheme =await navigationUtils.getCurrentTheme();

    expect(currentTheme).toBe('light');

});