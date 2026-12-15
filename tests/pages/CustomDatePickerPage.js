
class CustomDatePickerPage {
    constructor(page) {
        this.page = page;

        // Calendar Picker
        this.datepickerCard = page.getByTestId('datepicker-card');
        this.datepickerInput = page.getByTestId('datepicker-input');
        this.datepickerCalendar = page.getByTestId('datepicker-calendar');
        this.prevMonth = page.getByTestId('dp-prev-month');
        this.nextMonth = page.getByTestId('dp-next-month');
        this.monthYear = page.getByTestId('dp-month-year');
        this.days = page.getByTestId('dp-days');
        this.todayButton = page.getByTestId('dp-today');
        this.clearButton = page.getByTestId('dp-clear');
        this.datepickerResult = page.getByTestId('datepicker-result');

        // Typable Date
        this.typedDateCard = page.getByTestId('typed-date-card');
        this.typedDateInput = page.getByTestId('typed-date-input');
        this.typedDateCalendar = page.getByTestId('typed-date-calendar');
        this.typedPrevMonth = page.getByTestId('typed-prev-month');
        this.typedNextMonth = page.getByTestId('typed-next-month');
        this.typedDays = page.getByTestId('typed-days');
        this.typedToday = page.getByTestId('typed-today');
        this.typedClear = page.getByTestId('typed-clear');
        this.typedDateResult = page.getByTestId('typed-date-result');


        // Date Range
        this.dateRangeCard = page.getByTestId('daterange-card');
        this.rangeStart = page.getByTestId('range-start');
        this.rangeEnd = page.getByTestId('range-end');
        this.calculateRangeButton = page.getByTestId('calc-range-btn');
        this.rangeResult = page.getByTestId('range-result');
    }
}

module.exports = { CustomDatePickerPage };
