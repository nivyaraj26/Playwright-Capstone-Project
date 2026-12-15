class CounterPage {
    constructor(page) {
        this.page = page;

        // Counter
        this.incrementBtn = page.getByTestId('increment-btn');
        this.decrementBtn = page.getByTestId('decrement-btn');
        this.resetCounterBtn = page.getByTestId('reset-counter-btn');
        this.counterValue = page.getByTestId('counter-value');

        // Timer
        this.timerDisplay = page.getByTestId('timer-display');
        this.startTimerBtn = page.getByTestId('start-timer-btn');
        this.stopTimerBtn = page.getByTestId('stop-timer-btn');
        this.resetTimerBtn = page.getByTestId('reset-timer-btn');
        
        
        }
}

module.exports = { CounterPage };