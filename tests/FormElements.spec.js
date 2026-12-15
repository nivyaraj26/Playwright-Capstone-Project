
const { test, expect } = require('../tests/fixtures/test-fixtures');
const testData = require('../test-data/testData.json');


test.beforeEach(async ({ page,loginUtils }) => {
    await page.goto(process.env.BASE_URL);
    await loginUtils.loginFlow(
        testData.login.username,
        testData.login.password
    );
    await page.locator('#goToDashboard').click()

});

test.afterEach(async ({loginUtils})=>{
    await loginUtils.logoutFlow();
})
 
// Verify Form Elements Flow
test('Verify Form Elements Flow', async ({ formElementsUtils, formElementPage }) => {

    const data = testData.FormElements;

    await formElementsUtils.formflow(data);

    // Assertions
    await expect(formElementPage.successMessage).toBeVisible();

    // Console Logs
    console.log('Full Name:', data.fullname);
    console.log('Email:', data.email);
    console.log('Phone:', data.phone);
    console.log('Date of Birth:', data.dob);
    console.log('Country:', data.country);
    console.log('Bio:', data.bio);
    console.log('JavaScript Checked:', await formElementPage.checkbox.isChecked());
    console.log('Female Radio Checked:', await formElementPage.radiobtn.isChecked());

    await formElementsUtils.sliderFlow(data);

    // Slider Assertions
    await expect(formElementPage.volumeSlider).toHaveValue(String(data.volume));
    await expect(formElementPage.priceSlider).toHaveValue(String(data.price));
    await expect(formElementPage.colorpicker).toHaveValue(data.color);

    console.log('Volume:', await formElementPage.volumeSlider.inputValue());
    console.log('Price:', await formElementPage.priceSlider.inputValue());
    console.log('Color:', await formElementPage.colorpicker.inputValue());
});


// Verify Sliders and Range
test('Verify Sliders&Range', async ({ formElementsUtils, formElementPage }) => {

    const data = testData.FormElements;

    await formElementsUtils.sliderFlow(data);

    // Assertions
    await expect(formElementPage.volumeSlider).toHaveValue(String(data.volume));
    await expect(formElementPage.priceSlider).toHaveValue(String(data.price));
    await expect(formElementPage.colorpicker).toHaveValue(data.color);

    // Console Logs
    console.log('Volume:', await formElementPage.volumeSlider.inputValue());
    console.log('Price:', await formElementPage.priceSlider.inputValue());
    console.log('Color:', await formElementPage.colorpicker.inputValue());
});


// Verify Auto Suggest
test('Verify Auto Suggest', async ({ formElementsUtils, formElementPage }) => {

    await formElementsUtils.autoSuggestFlow();

    console.log('Selected Suggestion:', await formElementPage.autocompleteInput.inputValue());
});


// Verify Multi-Select
test('Verify Multi-Select', async ({ formElementsUtils, formElementPage }) => {

    await formElementsUtils.selectDropdownOptions(
        testData.FormElements.multiSelect
    );

    // Assertions
    await expect(formElementPage.selectedFrameworks).toContainText('React');
    await expect(formElementPage.selectedFrameworks).toContainText('Vue.js');
    await expect(formElementPage.selectedFrameworks).toContainText('Angular');

    // Console Logs
    console.log('Selected Frameworks:',await formElementPage.selectedFrameworks.allTextContents()
    );
});


// Verify Dropdown Variants
test('Verify Dropdown Variants', async ({ formElementsUtils, formElementPage }) => {

    // Custom Dropdown
    const selectedOption = await formElementsUtils.dropdown();
    console.log('Selected Option:', selectedOption);
    
    await expect(formElementPage.lowmsg).toBeVisible();

    // Searchable Dropdown
    const selectedCity = await formElementsUtils.searchDropdown();
    console.log('Selected City:', selectedCity);

    await expect(formElementPage.selectedcity).toBeVisible();
    await expect(formElementPage.selectedcity).toHaveText('Selected: toronto');

    // Grouped Dropdown
    const groupResult = await formElementsUtils.groupDropdown();
    console.log('Selected Group Option:', groupResult.selectedValue);
    console.log('Selected Group Option Text:', groupResult.selectedText);

    await expect(formElementPage.group).toHaveValue('suv');
    await expect(formElementPage.selectedGroupOption).toBeVisible();

    // Cascading Dropdown
    const cascadeResult = await formElementsUtils.cascadingDropdown();
    console.log('Selected Continent:', cascadeResult.continent);
    console.log('Selected Country:', cascadeResult.country);
    console.log('Selected City:', cascadeResult.city);

    await expect(formElementPage.cascadeContinent).toHaveValue('americas');
    await expect(formElementPage.cascadeCountry).toHaveValue('canada');
    await expect(formElementPage.cascadeCity).toHaveValue('toronto');
    await expect(formElementPage.cascaderesult).toHaveText('Selected: Americas → Canada → Toronto');

    // Delayed Dropdown
    const delayedValue = await formElementsUtils.loadDelayedDropdown();
    console.log('Selected Delayed Dropdown Option:', delayedValue);
    
    await expect(formElementPage.delaybtnmsg).toBeVisible();
    await expect(formElementPage.delaybtnmsg).toHaveText('Selected: Electronics');
});
