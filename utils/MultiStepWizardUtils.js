
const { faker } = require('@faker-js/faker');

class MultiStepWizardUtils {
    constructor(multiStepWizardPage) {
        this.multiStepWizardPage = multiStepWizardPage;
    }

    async completeWizard() {
        const page = this.multiStepWizardPage;

        // Generate Faker Test Data
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();
        const email = faker.internet.email({
            firstName,
            lastName
        });

        const street = faker.location.streetAddress();
        const city = faker.location.city();
        const zip = faker.location.zipCode('#####');

        console.log('Generated Test Data:', {
            firstName,
            lastName,
            email,
            street,
            city,
            zip
        });

        // Scroll to Wizard
        await page.wizardCard.scrollIntoViewIfNeeded();

        // STEP 1 - Personal Information
        await page.firstName.fill(firstName);
        await page.lastName.fill(lastName);
        await page.email.fill(email);

        await page.nextButton.click();

        // STEP 2 - Address Details
        await page.street.waitFor({ state: 'visible' });

        await page.street.fill(street);
        await page.city.fill(city);
        await page.zip.fill(zip);

        await page.nextButton.click();

        // STEP 3 - Payment Details
        await page.cardNumber.waitFor({ state: 'visible' });

        await page.visa.check();
        await page.cardNumber.fill('4111111111111111');
        await page.expiry.fill('12/30');
        await page.cvv.fill('123');

        await page.nextButton.click();

        // STEP 4 - Review
        await page.review.waitFor({ state: 'visible' });

        const reviewText = await page.review.innerText();

        console.log('Review Summary:', reviewText);

        await page.agree.check();

        await page.nextButton.click();

        // SUCCESS
        await page.successPanel.waitFor({ state: 'visible' });

        const successText = await page.successPanel.innerText();

        console.log('Success Message:', successText);

        return {
            reviewDisplayed: reviewText.trim().length > 0,
            submitted: successText.includes('Order Submitted!'),
            successMessage: successText
        };
    }
}

module.exports = { MultiStepWizardUtils };
