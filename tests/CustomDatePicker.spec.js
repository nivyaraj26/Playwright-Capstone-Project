
const { test, expect } = require('./fixtures/test-fixtures');

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASE_URL);
});

test('Verify Calendar Picker and Month Navigation', async ({ customDatePickerUtils }) => {
    const result = await customDatePickerUtils.verifyCalendarPicker();

    expect(result.monthChanged).toBe(true);
    expect(result.dateSelected).toBe(true);
});

test('Verify Calendar Clear Functionality', async ({ customDatePickerUtils }) => {
    const result = await customDatePickerUtils.verifyCalendarClear();

    expect(result.beforeClear).not.toBe('');
    expect(result.cleared).toBe(true);
});

test('Verify Typable Date', async ({ customDatePickerUtils }) => {
    const result = await customDatePickerUtils.verifyTypedDate();

    expect(result.dateEntered).toBe(true);
});


test('Verify Date Range Calculation', async ({ customDatePickerUtils }) => {
    const result = await customDatePickerUtils.verifyDateRange();

    expect(result.resultDisplayed).toBe(true);
});
