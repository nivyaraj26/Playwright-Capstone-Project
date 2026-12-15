const{test, expect} = require('../tests/fixtures/test-fixtures');
const { InteractionsPage } = require('./pages/InteractionsPage');

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASE_URL);
});

test('Verify Hover Effects', async ({ interactionsUtils }) => {

    const result = await interactionsUtils.verifyHoverElements();

    console.log('Tooltip Text:', result.tooltipText);
    console.log('Before Scale:', result.beforeScale);
    console.log('After Scale:', result.afterScale);
    console.log('Before Rotate:', result.beforeRotate);
    console.log('After Rotate:', result.afterRotate);
    console.log('Before Color:', result.beforeColor);
    console.log('After Color:', result.afterColor);


    expect(result.tooltipText).toBe("I'm a tooltip!");
    expect(result.afterScale.width).toBeGreaterThan(result.beforeScale.width);
    expect(result.afterScale.height).toBeGreaterThan(result.beforeScale.height);
    expect(result.afterRotate).not.toBe(result.beforeRotate);
    expect(result.afterColor).not.toBe(result.beforeColor);
    })

test('Verify Mouse Actions', async ({ interactionsUtils }) => {

    const result = await interactionsUtils.verifyMouseActions();


    console.log('Tooltip Text:', result.tooltipText);
    console.log('Tooltip Visible:', result.tooltipVisible);
    console.log('Double Click Result:', result.doubleClickText);
    console.log('Right Click Result:', result.rightClickText);

    // Tooltip Assertions
    expect(result.tooltipVisible).toBe(true);
    expect(result.tooltipText).toContain('This is a custom tooltip');
    expect(result.tooltipText).toContain('HTML');

    // Double Click Assertion
    expect(result.doubleClickText).toBe('Double-clicked!');

    // Right Click Assertion
    expect(result.rightClickText).toBe('Right-clicked!');

});

test('Verify Drag and Drop', async ({ interactionsUtils }) => {

    const result = await interactionsUtils.verifyDragAndDrop();

    expect(result.afterReorder[0]).toContain('Check emails');


    
});

test('Verify Toggle buttons', async ({ interactionsUtils }) => {

    const result = await interactionsUtils.verifyToggleButtons();

    console.log('Bold Active:', result.boldActive);
    console.log('Italic Active:', result.italicActive);
    console.log('Underline Active:', result.underlineActive);

    expect(result.boldActive).toBe(true);
    expect(result.italicActive).toBe(true);
    expect(result.underlineActive).toBe(true);

})

test('Verify Notifications Toggle', async ({ interactionsUtils }) => {

    const result = await interactionsUtils.verifyNotificationsToggle();

    console.log('Initial State:', result.initialState);
    console.log('After ON:', result.onState);
    console.log('After OFF:', result.offState);

    expect(result.onState).toBe(true);
    expect(result.offState).toBe(false);
});
