
class ModalsAlertsUtils {
    constructor(modalsAlertsPage) {
        this.modalsAlertsPage = modalsAlertsPage;
    }

    async verifyNormalModal() {
        const page = this.modalsAlertsPage;

        // Open Normal Modal
        await page.openModalBtn.click();

        const modalVisible = await page.modal.isVisible();
        const modalTitle = await page.modalTitle.innerText();

        // Enter Feedback
        await page.modalTextarea.fill('This is my feedback');

        const enteredText = await page.modalTextarea.inputValue();

        // Confirm Feedback
        await page.modalConfirmBtn.click();

        // Capture the result displayed on the page
        const dialogResult = await page.dialogResult.innerText();

        const modalAfterConfirm = await page.modal.isVisible();

        return {
            modalVisible,
            modalTitle,
            enteredText,
            dialogResult,
            modalAfterConfirm
        };
    }


    async verifyNestedModal() {
        const page = this.modalsAlertsPage;

        // Step 1: Open Parent Modal
        await page.openNestedBtn.click();

        const parentModalVisible = await page.modal.isVisible();
        const parentModalTitle = await page.modalTitle.innerText();

        // Step 2: Open Nested Modal from Parent Modal
        await page.openNestedInner.click();

        const nestedModalVisible = await page.nestedModal.isVisible();
        const nestedModalTitle = await page.nestedModalTitle.innerText();

        // Step 3: Close Nested Modal
        await page.closeNestedBtn.click();

        const nestedModalAfterClose = await page.nestedModal.isVisible();
        const parentModalAfterClose = await page.modal.isVisible();

        // Step 4: Close Parent Modal
        await page.modalCloseBtn.click();

        const parentModalAfterClosing = await page.modal.isVisible();

        return {
            parentModalVisible,
            parentModalTitle,
            nestedModalVisible,
            nestedModalTitle,
            nestedModalAfterClose,
            parentModalAfterClose,
            parentModalAfterClosing
        };
    }




    async verifyConfirmDialog() {
        const page = this.modalsAlertsPage;

        // 1. Test Confirm Action
        await page.openConfirmBtn.click();

        const confirmModalVisible = await page.modalOverlay.isVisible();
        const confirmModalTitle = await page.modalTitle.innerText();

        await page.modalConfirmBtn.click();

        const afterConfirm = await page.dialogResult.innerText();
        const overlayAfterConfirm = await page.modalOverlay.isVisible();

        // 2. Test Cancel Action
        await page.openConfirmBtn.click();

        const cancelModalVisible = await page.modalOverlay.isVisible();

        await page.modalCancelBtn.click();

        const afterCancel = await page.dialogResult.innerText();
        const overlayAfterCancel = await page.modalOverlay.isVisible();

        return {
            confirmModalVisible,
            confirmModalTitle,
            afterConfirm,
            overlayAfterConfirm,
            cancelModalVisible,
            afterCancel,
            overlayAfterCancel
        };
    }
    async verifyErrorToast() {
        const page=this.modalsAlertsPage;
        await page.errorToastButton.click();
        await page.page.waitForTimeout(500);
        const toastText = await page.page.locator('body').innerText();
        console.log('Error Toast:', toastText);
        return toastText;
        }

    async verifyInlineErrorAlert() {
        const page = this.modalsAlertsPage;
        const errorAlertVisible = await page.errorAlert.isVisible();
        const errorAlertText = await page.errorAlert.innerText();
        const errorAlertClass = await page.errorAlert.getAttribute('class');
        console.log('Error Alert:', {errorAlertVisible,errorAlertText,});
        return {
            errorAlertVisible,
            errorAlertText,
            };
        }
    async verifyNativeConfirm() {
        const page = this.modalsAlertsPage;

        // Accept Confirm Dialog
        let confirmMessage;

        page.page.once('dialog', async dialog => {
            confirmMessage = dialog.message();
            await dialog.accept();
            });

        await page.nativeConfirmButton.click();
        const afterAccept = await page.nativeResult.innerText();
            // Dismiss Confirm Dialog
        page.page.once('dialog', async dialog => {
            await dialog.dismiss();
        });
        await page.nativeConfirmButton.click();
        const afterDismiss = await page.nativeResult.innerText();
        return {
                confirmMessage,
                afterAccept,
                afterDismiss
            };
        }
        
        
    async verifyBasicAuth() {
        const page = this.modalsAlertsPage.page;

        const context = await page.context().browser().newContext({
            httpCredentials: {
                username: 'admin',
                password: 'password123'
            }
        });

        const authPage = await context.newPage();

        try {
            const response = await authPage.goto(
                'https://httpbin.org/basic-auth/admin/password123'
            );

            const responseBody = await authPage.locator('body').innerText();

            return {
                status: response.status(),
                authenticated: responseBody.includes('"authenticated": true'),
                responseBody
            };
        } finally {
            await context.close();
        }
    }


}
module.exports={ModalsAlertsUtils}