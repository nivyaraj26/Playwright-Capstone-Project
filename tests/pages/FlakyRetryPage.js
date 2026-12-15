
class FlakyRetryPage {
    constructor(page) {
        this.page = page;

        // Cards
        this.randomAppearCard = page.getByTestId('random-appear-card');
        this.delayedButtonCard = page.getByTestId('delayed-button-card');
        this.changingTextCard = page.getByTestId('changing-text-card');



        // Delayed Button
        this.spawnDelayedButton = page.getByTestId('spawn-delayed-btn');
        this.delayedButtonContainer = page.getByTestId('delayed-btn-container');
        this.spawnedButton = page.getByTestId('spawned-button');

    }
}

module.exports = { FlakyRetryPage };
