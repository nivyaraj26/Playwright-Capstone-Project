
class MultiStepWizardPage {
    constructor(page) {
        this.page = page;

        // Wizard Card
        this.wizardCard = page.getByTestId('wizard-card');

        // Step Indicators
        this.step1 = page.getByTestId('wizard-step-1');
        this.step2 = page.getByTestId('wizard-step-2');
        this.step3 = page.getByTestId('wizard-step-3');
        this.step4 = page.getByTestId('wizard-step-4');

        // Step 1 - Personal Information
        this.firstName = page.getByTestId('wiz-firstname');
        this.lastName = page.getByTestId('wiz-lastname');
        this.email = page.getByTestId('wiz-email');
        this.error1 = page.getByTestId('wiz-error-1');

        // Step 2 - Address
        this.street = page.getByTestId('wiz-street');
        this.city = page.getByTestId('wiz-city');
        this.zip = page.getByTestId('wiz-zip');
        this.error2 = page.getByTestId('wiz-error-2');

        // Step 3 - Payment
        this.visa = page.getByTestId('wiz-visa');
        this.mastercard = page.getByTestId('wiz-mastercard');
        this.amex = page.getByTestId('wiz-amex');
        this.cardNumber = page.getByTestId('wiz-cardnum');
        this.expiry = page.getByTestId('wiz-expiry');
        this.cvv = page.getByTestId('wiz-cvv');
        this.error3 = page.getByTestId('wiz-error-3');

        // Step 4 - Review
        this.review = page.getByTestId('wiz-review');
        this.agree = page.getByTestId('wiz-agree');
        this.error4 = page.getByTestId('wiz-error-4');

        // Navigation
        this.previousButton = page.getByTestId('wiz-prev');
        this.nextButton = page.getByTestId('wiz-next');

        // Success
        this.successPanel = page.getByTestId('wizard-success');
        this.restartButton = page.getByTestId('wiz-restart');
    }
}

module.exports = { MultiStepWizardPage };
