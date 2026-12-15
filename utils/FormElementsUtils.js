
class FormElementsUtils {
    constructor(FormElementsPage) {
        this.formElementsPage = FormElementsPage;
    }

    // Form Elements
    async formflow(data) {
        const page = this.formElementsPage.page;

        await page.goto('/');

        await this.formElementsPage.fullNameInput.fill(data.fullname);
        await this.formElementsPage.emailInput.fill(data.email);
        await this.formElementsPage.passwordInput.fill(data.password);
        await this.formElementsPage.phoneInput.fill(data.phone);
        await this.formElementsPage.dob.fill(data.dob);
        await this.formElementsPage.country.selectOption({ label: data.country });
        await this.formElementsPage.radiobtn.check();
        await this.formElementsPage.checkbox.check();
        await this.formElementsPage.bio.fill(data.bio);
        await this.formElementsPage.terms.check();
        await this.formElementsPage.registerbtn.click();
    }

    // Sliders and Color Picker
    async sliderFlow(data) {
        const page = this.formElementsPage.page;

        await this.setSliderValue(
            this.formElementsPage.volumeSlider,
            data.volume
        );

        await this.setSliderValue(
            this.formElementsPage.priceSlider,
            data.price
        );

        await this.formElementsPage.colorpicker.fill(data.color);
    }

    async setSliderValue(slider, targetValue) {
        const details = await slider.evaluate(element => ({
            min: Number(element.min || 0),
            max: Number(element.max || 100),
            step: Number(element.step || 1)
        }));

        const { min, max, step } = details;

        if (targetValue < min || targetValue > max) {
            throw new Error('Target value is outside the slider range');
        }

        if ((targetValue - min) % step !== 0) {
            throw new Error('Target value does not match slider step');
        }

        await slider.focus();
        await slider.press('Home');

        const steps = (targetValue - min) / step;

        for (let i = 0; i < steps; i++) {
            await slider.press('ArrowRight');
        }
    }

    // Auto Suggest
    async autoSuggestFlow() {
        const page = this.formElementsPage.page;

        await this.formElementsPage.autocompleteInput.fill('Py');

        await page.getByTestId('autocomplete-option-python').click();

        await this.formElementsPage.autocompleteInput.fill('Ja');

        await page.getByTestId('autocomplete-option-java').click();
    }

    // Multi-Select Dropdown
    async selectDropdownOptions(data) {
        const page = this.formElementsPage.page;

        await this.formElementsPage.Dropdown.selectOption(
            data.frameworks.map(framework => ({ label: framework }))
        );
    }

    // Custom Dropdown
    async dropdown() {
        const page = this.formElementsPage.page;

        await this.formElementsPage.customDropdown.nth(0).click();

        await this.formElementsPage.lowOption.click();

        return await this.formElementsPage.lowOption.textContent();
    }

    // Searchable Dropdown
    async searchDropdown() {
        const page = this.formElementsPage.page;

        await this.formElementsPage.searchableDropdown.fill('To');

        await page.locator('li')
            .filter({ hasText: 'Toronto' })
            .click();

        return await this.formElementsPage.searchableDropdown.inputValue();
    }

    // Grouped Dropdown
    async groupDropdown() {
        const page = this.formElementsPage.page;

        await this.formElementsPage.group.selectOption('suv');

        return {
            selectedValue: await this.formElementsPage.group.inputValue(),
            selectedText: await this.formElementsPage.selectedGroupOption.textContent()
        };
    }

    // Cascading Dropdown
    async cascadingDropdown() {
        const page = this.formElementsPage.page;

        await this.formElementsPage.cascadeContinent.selectOption('Americas');
        await this.formElementsPage.cascadeCountry.selectOption('Canada');
        await this.formElementsPage.cascadeCity.selectOption('Toronto');

        return {
            continent: await this.formElementsPage.cascadeContinent.inputValue(),
            country: await this.formElementsPage.cascadeCountry.inputValue(),
            city: await this.formElementsPage.cascadeCity.inputValue()
        };
    }

    // Delayed Dropdown
    async loadDelayedDropdown() {
        const page = this.formElementsPage.page;

        await this.formElementsPage.delaybtn.click();

        await this.formElementsPage.delayoption.waitFor({
            state: 'visible'
        });

        await this.formElementsPage.delayoption.selectOption('Electronics');

        return await this.formElementsPage.delayoption.inputValue();
    }
}

module.exports = { FormElementsUtils };
 