
class LocatorsUtils {
    constructor(locatorsPage) {
        this.locatorsPage = locatorsPage;
        this.page = locatorsPage.page;
    }

    // 1. getByRole()
    async verifyGetByRole() {
        const page = this.page;

        const submitButton = page.getByRole('button', {
            name: 'Submit order'
        });

        const heading = page.getByRole('heading', {
            name: 'Account settings',
            level: 3
        });

        const fullName = page.getByRole('textbox', {
            name: 'Full name'
        });

        const subscribe = page.getByRole('checkbox', {
            name: /Subscribe/
        });

        const expressShipping = page.getByRole('radio', {
            name: 'Express shipping'
        });

        const result = {
            submitButtonVisible: await submitButton.isVisible(),
            headingVisible: await heading.isVisible(),
            fullNameVisible: await fullName.isVisible(),
            subscribeVisible: await subscribe.isVisible(),
            expressShippingVisible: await expressShipping.isVisible()
        };

        await fullName.fill('Ada Lovelace');
        result.fullNameValue = await fullName.inputValue();

        await subscribe.check();
        result.subscribeChecked = await subscribe.isChecked();

        await expressShipping.check();
        result.expressShippingChecked =
            await expressShipping.isChecked();

        return result;
    }

    // 2. getByText()
    async verifyGetByText() {
        const page = this.page;

        const welcomeText = page.getByText(/^Welcome back, Sagar!/);
        const deleteText = page.getByText('Delete', {
            exact: true
        });
        const priceText = page.getByText('$49.99', {
    exact: true
});

        const premiumPlan = page.getByRole('listitem')
            .filter({ hasText: 'Premium' });
            

        const result = {
            welcomeVisible: await welcomeText.isVisible(),
            exactDeleteVisible: await deleteText.isVisible(),
            priceVisible: await priceText.isVisible(),
            premiumPlanVisible: await premiumPlan.isVisible(),
            premiumPlanCount: await premiumPlan.count()
        };

        return result;
    }

    // 3. getByLabel()
    async verifyGetByLabel() {
        const page = this.page;

        const email = page.getByLabel('Email address');

        const rememberMe = page.getByLabel('Remember me');

        const cardNumber = page.getByLabel('Card number');

        const password = page.getByLabel('Password', {
            exact: true
        });

        await email.fill('user@example.com');
        await rememberMe.check();
        await cardNumber.fill('4242 4242 4242 4242');

        return {
            emailValue: await email.inputValue(),
            rememberMeChecked: await rememberMe.isChecked(),
            cardNumberVisible: await cardNumber.isVisible(),
            passwordVisible: await password.isVisible()
        };
    }

    // 4. getByPlaceholder()
    async verifyGetByPlaceholder() {
        const page = this.page;

        const search = page.getByPlaceholder('Search the docs');

        const comment = page.getByPlaceholder('Leave a comment…');

        const email = page.getByPlaceholder(
            'name@work-email.com',
            { exact: true }
        );

        await search.fill('locators');
        await comment.fill('Great work!');
        await email.fill('a@b.com');

        return {
            searchValue: await search.inputValue(),
            commentValue: await comment.inputValue(),
            emailValue: await email.inputValue()
        };
    }

    // 5. getByAltText()
    async verifyGetByAltText() {
        const page = this.page;

        const mountainImage = page.getByAltText(
            'Mountain landscape'
        );

        const productImage = page.getByAltText(
            'Product thumbnail'
        );

        const avatarImage = page.getByAltText(/avatar/i);

        return {
            mountainVisible: await mountainImage.isVisible(),
            productVisible: await productImage.isVisible(),
            avatarCount: await avatarImage.count()
        };
    }

    // 6. getByTitle()
    async verifyGetByTitle() {
        const page = this.page;

        const closeDialog = page.getByTitle('Close dialog');

        const verifiedAccount = page.getByTitle(
            'Verified account'
        );

        const settings = page.getByTitle(
            'Open settings',
            { exact: true }
        );

        return {
            closeDialogVisible: await closeDialog.isVisible(),
            verifiedAccountVisible:
                await verifiedAccount.isVisible(),
            settingsVisible: await settings.isVisible()
        };
    }

    // 7. getByTestId()

async verifyGetByTestId() {
    const page = this.page;

    // Basic getByTestId example
    const checkoutButton = page.getByTestId('checkout-button');

    // Scoped locator example
    const productCard = page.getByTestId('product-card');

    const addButton = productCard.getByRole('button', {
        name: 'Add'
    });

    // Custom test ID example
    const customElement = page.getByTestId('testid-custom');

    return {
        checkoutVisible: await checkoutButton.isVisible(),

        productCardVisible: await productCard.isVisible(),

        addButtonVisible: await addButton.isVisible(),

        customElementVisible: await customElement.isVisible()
    };
}


    // 8. HTML Element and ARIA Role Map
    async verifyRoleMap() {
        const page = this.page;

        const heading = this.locatorsPage.roleMapHeading;

        const htmlHeader = page.getByText('HTML element', {
            exact: true
        });

        const ariaHeader = page.getByText(
            'Implicit ARIA role',
            { exact: true }
        );

        const usageHeader = page.getByText(
            'getByRole() usage & notes',
            { exact: true }
        );

        return {
            headingVisible: await heading.isVisible(),
            htmlHeaderVisible: await htmlHeader.isVisible(),
            ariaHeaderVisible: await ariaHeader.isVisible(),
            usageHeaderVisible: await usageHeader.isVisible()
        };
    }
}

module.exports = { LocatorsUtils };
