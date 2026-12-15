const { test, expect } = require('./fixtures/test-fixtures');
const authdata = require('../test-data/testData.json')

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASE_URL, {
        waitUntil: 'domcontentloaded'
    });
});

test('Verify Normal Modal', async ({ modalsAlertsUtils }) => {
    
    const result = await modalsAlertsUtils.verifyNormalModal();

    console.log('Modal Visible:', result.modalVisible);
    console.log('Modal Title:', result.modalTitle);
    console.log('Entered Feedback:', result.enteredText);
    console.log('Dialog Result:', result.dialogResult);
    console.log('Modal After Confirm:', result.modalAfterConfirm);

    expect(result.modalVisible).toBe(true);
    expect(result.modalTitle).toBe('Sample Modal');
    expect(result.enteredText).toBe('This is my feedback');
    expect(result.dialogResult).not.toBe('');
    expect(result.modalAfterConfirm).toBe(false);
    })

test('Verify Nested Modal', async ({ modalsAlertsUtils }) => {
    
    const result = await modalsAlertsUtils.verifyNestedModal();

    console.log('Parent Modal Visible:', result.parentModalVisible);
    console.log('Nested Modal Visible:', result.nestedModalVisible);
    console.log('Nested Modal Title:', result.nestedModalTitle);
    console.log('Nested Modal After Close:', result.nestedModalAfterClose);
    console.log('Parent Modal After Nested Close:', result.parentModalAfterClose);
    console.log('Parent Modal After Closing:', result.parentModalAfterClosing);

    expect(result.parentModalVisible).toBe(true);
    expect(result.parentModalTitle).toBe('Parent Modal');

    expect(result.nestedModalVisible).toBe(true);
    expect(result.nestedModalTitle).toBe('Nested Modal');

    expect(result.nestedModalAfterClose).toBe(false);
    expect(result.parentModalAfterClose).toBe(true);
    expect(result.parentModalAfterClosing).toBe(false);
    });


test('Verify Confirm Dialog', async ({ modalsAlertsUtils }) => {
    
    const result = await modalsAlertsUtils.verifyConfirmDialog();

    console.log('Confirm Modal Visible:', result.confirmModalVisible);
    console.log('Confirm Modal Title:', result.confirmModalTitle);
    console.log('After Confirm:', result.afterConfirm);
    console.log('Overlay After Confirm:', result.overlayAfterConfirm);

    console.log('Cancel Modal Visible:', result.cancelModalVisible);
    console.log('After Cancel:', result.afterCancel);
    console.log('Overlay After Cancel:', result.overlayAfterCancel);

    expect(result.confirmModalVisible).toBe(true);
    expect(result.confirmModalTitle).toBe('Confirm Action');
    expect(result.afterConfirm).not.toBe('');
    expect(result.overlayAfterConfirm).toBe(false);

    expect(result.cancelModalVisible).toBe(true);
    expect(result.afterCancel).not.toBe('');
    expect(result.overlayAfterCancel).toBe(false);
});

test('Verify Error Toast', async ({ modalsAlertsUtils }) => {

    const toastText = await modalsAlertsUtils.verifyErrorToast();

    expect(toastText).toContain('Error');

});

test('Verify Inline Error Alert', async ({modalsAlertsUtils}) => {

    const toastText = await modalsAlertsUtils.verifyInlineErrorAlert();
    expect(toastText.errorAlertVisible).toBe(true);
    expect(toastText.errorAlertText).toContain('Error!');
    

});

test('Verify Native Confirm Dialog', async ({ modalsAlertsUtils }) => {

    const result = await modalsAlertsUtils.verifyNativeConfirm();

    console.log('Native Confirm Details:', result);

    expect(result.confirmMessage).toBeTruthy();
    expect(result.afterAccept).toBeTruthy();
    expect(result.afterDismiss).toBeTruthy();

});

test('Verify Basic Authentication', async ({ modalsAlertsUtils }) => {
        const result = await modalsAlertsUtils.verifyBasicAuth();

        expect(result.status).toBe(200);
        expect(result.authenticated).toBe(true);
    });