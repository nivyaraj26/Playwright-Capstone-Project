
class ModalsAlertsPage {
    constructor(page) {
        this.page = page;

        // Normal Modal
        this.openModalBtn = page.getByTestId('open-modal-btn');

        // Normal Modal
        this.modal = page.getByTestId('modal');
        this.modalTitle = page.getByTestId('modal-title');
        this.modalBody = page.getByTestId('modal-body');
        this.modalTextarea = page.getByTestId('modal-textarea');
        this.modalCloseBtn = page.getByTestId('modal-close');
        this.modalCancelBtn = page.getByTestId('modal-cancel');
        this.modalConfirmBtn = page.getByTestId('modal-confirm');
        this.dialogResult = page.getByTestId('dialog-result');
        
        
        // Nested Modal
        this.openNestedBtn = page.getByTestId('open-nested-btn');
        this.nestedModal = page.getByTestId('nested-modal');
        this.nestedModalTitle = page.locator('#nestedModalTitle');
        this.nestedModalCloseBtn = page.getByTestId('nested-modal-close');
        this.closeNestedBtn = page.getByTestId('close-nested-btn');
        this.modal = page.getByTestId('modal');
        this.openNestedInner = page.getByTestId('open-nested-inner');

        this.openConfirmBtn = page.getByTestId('open-confirm-btn');
        this.clsConfirmbtn= page.locator('#modalConfirm')
        this.dialogResult = page.getByTestId('dialog-result');
        this.modalOverlay = page.getByTestId('modal-overlay');

        // Notifications
        this.notificationsCard = page.getByTestId('toasts-card');
        this.successToastButton = page.getByTestId('toast-success');
        this.errorToastButton = page.getByTestId('toast-error');
        this.warningToastButton = page.getByTestId('toast-warning');
        this.infoToastButton = page.getByTestId('toast-info');

        // Native Dialogs
        this.nativeConfirmButton = page.getByTestId('native-confirm');
        this.nativeResult = page.getByTestId('native-result');

        // Inline Alerts
        this.errorAlert = page.getByTestId('alert-error');
        
        // Basic authentication
        this.basicAuthBtn = page.getByTestId('basic-auth-btn');
        this.basicAuthUsername = page.getByTestId('basic-auth-username');
        this.basicAuthPassword = page.getByTestId('basic-auth-password');
            }
    }

module.exports = { ModalsAlertsPage };
