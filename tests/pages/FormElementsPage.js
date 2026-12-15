
class FormElementsPage {
    constructor(page) {
        this.page = page;

        // Form Elements
        this.fullNameInput = page.locator('#fullName');
        this.emailInput = page.locator('#email');
        this.passwordInput = page.locator('#password');
        this.phoneInput = page.getByLabel('Phone Number'); 
        this.dob = page.getByTestId('input-dob');
        this.country = page.locator('#country');
        this.radiobtn = page.locator('#radioFemale');
        this.checkbox = page.getByLabel('JavaScript');
        this.bio = page.getByLabel('Bio');
        this.terms = page.getByTestId('check-terms');
        this.registerbtn = page.getByRole('button', { name: 'Register' });
        this.successMessage = page.locator('#formSuccess');

        // Sliders and Color Picker
        this.volumeSlider = page.locator('#volumeSlider');
        this.priceSlider = page.locator('#priceRange');
        this.colorpicker = page.locator('#colorPicker');

        // Auto Suggest
        this.autocompleteInput = page.locator('#searchInput');

        // Multi-Select Dropdown
        this.Dropdown = page.locator('#multiselectGroup select');
        this.selectedFrameworks = page.getByTestId('selected-frameworks');

        // Custom Dropdown
        this.customDropdown = page.getByTestId('custom-dropdown');
        this.lowmsg = page.getByText('Selected: low', { exact: true });
        this.lowOption = page.getByTestId('custom-opt-low');

        // Searchable Dropdown
        this.searchableDropdown = page.getByPlaceholder('Type to filter cities...');
        this.selectedcity = page.getByText('Selected: toronto', { exact: true });

        // Grouped Dropdown
        this.group = page.locator('#groupedSelect');
        this.selectedGroupOption = page.getByTestId('grouped-select-result');

        // Cascading Dropdown
        this.cascadeContinent = page.locator('#cascadeContinent');
        this.cascadeCountry = page.locator('#cascadeCountry');
        this.cascadeCity = page.locator('#cascadeCity');
        this.cascaderesult = page.getByTestId('cascade-result');

        // Delayed Dropdown
        this.delaybtn = page.locator('#loadDelayedDropdownBtn');
        this.delayoption = page.locator('#delayedSelect');
        this.delaybtnmsg = page.getByTestId('delayed-dropdown-result');
    }
}

module.exports = { FormElementsPage };
