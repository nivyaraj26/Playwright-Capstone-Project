
class CustomDatePickerUtils {
    constructor(customDatePickerPage) {
        this.customDatePickerPage = customDatePickerPage;
    }

    // 1. Calendar Picker
    async verifyCalendarPicker() {
        const page = this.customDatePickerPage;

        await page.datepickerCard.scrollIntoViewIfNeeded();

        // Open calendar
        await page.datepickerInput.click();
        await page.datepickerCalendar.waitFor({ state: 'visible' });

        const initialMonth = await page.monthYear.innerText();

        // Navigate to next month
        await page.nextMonth.click();

        await page.page.waitForFunction((oldMonth) => {
            const element = document.querySelector(
                '[data-testid="dp-month-year"]'
            );

            return element && element.textContent.trim() !== oldMonth;
        }, initialMonth);

        const nextMonth = await page.monthYear.innerText();

        // Navigate back
        await page.prevMonth.click();

        // Select the 15th of the displayed month
        const day15 = page.days.locator(
            'button.dp-day:not(.other-month)'
        ).filter({ hasText: /^15$/ });

        await day15.click();

        const selectedDate = await page.datepickerInput.inputValue();

        console.log('Initial Month:', initialMonth);
        console.log('Next Month:', nextMonth);
        console.log('Selected Date:', selectedDate);

        return {
            initialMonth,
            nextMonth,
            selectedDate,
            monthChanged: initialMonth !== nextMonth,
            dateSelected: selectedDate.trim() !== ''
        };
    }

    // 2. Clear Calendar Selection
    async verifyCalendarClear() {
        const page = this.customDatePickerPage;

        await page.datepickerCard.scrollIntoViewIfNeeded();

        await page.datepickerInput.click();
        await page.datepickerCalendar.waitFor({ state: 'visible' });

        // Select Today first
        await page.todayButton.click();

        const beforeClear = await page.datepickerInput.inputValue();

        // Open calendar again and clear
        await page.datepickerInput.click();
        await page.clearButton.click();

        const afterClear = await page.datepickerInput.inputValue();

        console.log('Before Clear:', beforeClear);
        console.log('After Clear:', afterClear);

        return {
            beforeClear,
            afterClear,
            cleared: afterClear === ''
        };
    }

    // 3. Typable Date
    async verifyTypedDate() {
        const page = this.customDatePickerPage;

        await page.typedDateCard.scrollIntoViewIfNeeded();

        const date = '15-01-2027';

        await page.typedDateInput.fill(date);
        await page.typedDateInput.press('Tab');

        const enteredDate = await page.typedDateInput.inputValue();

        console.log('Entered Date:', enteredDate);

        return {
            expectedDate: date,
            enteredDate,
            dateEntered: enteredDate === date
        };
    }
      

    // 4. Date Range
    async verifyDateRange() {
        const page = this.customDatePickerPage;

        await page.dateRangeCard.scrollIntoViewIfNeeded();

        const startDate = '2026-12-01';
        const endDate = '2026-12-11';

        await page.rangeStart.fill(startDate);
        await page.rangeEnd.fill(endDate);

        await page.calculateRangeButton.click();

        const result = await page.rangeResult.innerText();

        console.log('Start Date:', startDate);
        console.log('End Date:', endDate);
        console.log('Date Range Result:', result);

        return {
            startDate,
            endDate,
            result,
            resultDisplayed: result.trim().length > 0
        };
    }
}

module.exports = { CustomDatePickerUtils };
