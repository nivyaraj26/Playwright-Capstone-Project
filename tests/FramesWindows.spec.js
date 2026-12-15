const { test, expect } = require('./fixtures/test-fixtures');

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASE_URL);
});

test('Verify iFrame Form Submission', async ({ framesWindowsUtils }) => {
    
    const result = await framesWindowsUtils.verifyIframeForm();

    console.log('Submission Successful:', result.submitted);
    console.log('Name Verified:', result.name);
    console.log('Priority Verified:', result.priority);
    console.log('Urgent Verified:', result.urgent);
    console.log('Message Verified:', result.message);

    expect(result.submitted).toBe(true);
    expect(result.name).toBe(true);
    expect(result.priority).toBe(true);
    expect(result.urgent).toBe(true);
    expect(result.message).toBe(true);
});

test('Verify Nested Frames Interaction', async ({ framesWindowsUtils }) => {

    const result = await framesWindowsUtils.verifyNestedFrames();

    console.log('Submission Successful:', result.submitted);
    console.log('Name Verified:', result.name);
    console.log('Message Verified:', result.message);

    expect(result.submitted).toBe(true);
    expect(result.name).toBe(true);
    expect(result.message).toBe(true);
    });

    
test('Verify New Tab Handling', async ({ framesWindowsUtils}) => {
    const result = await framesWindowsUtils.verifyNewTab();

    expect(result.opened).toBe(true);
    expect(result.url).not.toBe('');
    expect(result.title).not.toBe('');
});


test('Verify Popup Window Handling', async ({ framesWindowsUtils }) => {
    
    const result = await framesWindowsUtils.verifyPopupWindow();

    expect(result.opened).toBe(true);
    expect(result.url).not.toBe('');
    expect(result.title).not.toBe('');
});

test('Verify Print Dialog Handling', async ({framesWindowsUtils }) => {
    
    const result = await framesWindowsUtils.verifyPrintDialog();

    expect(result.printTriggered).toBe(true);
});


