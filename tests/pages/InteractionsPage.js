
class InteractionsPage {

    constructor(page) {
        this.page = page;

        // Hover Effects
            this.hoverMe = page.getByText('Hover me', { exact: true });
            this.scale = page.getByText('Scale', { exact: true });
            this.rotate = page.getByText('Rotate', { exact: true });
            this.color = page.getByTestId('hover-box-4');

        // Tooltip and Mouse Actions
            this.tooltipBtn = page.getByRole('button', { name: 'Hover for tooltip' });
            this.doubleClickBtn = page.getByRole('button', { name: 'Double Click Me' });
            this.rightClickBtn = page.getByRole('button', { name: 'Right Click Me' });

            
        // Mouse Action Results
            this.tooltipResult = page.getByTestId('custom-tooltip');
            this.doubleClickResult = page.getByTestId('double-click-result');
            this.rightClickResult = page.getByTestId('right-click-result');

        // Drag and Drop
        
            this.writeCode = page.getByTestId('dnd-item-2');
            this.reviewPRs = page.getByText('Review PRs', { exact: true });
            this.runTests = page.getByText('Run tests', { exact: true });
            this.dragItems = page.locator('[data-testid^="dnd-item-"]');
            this.checkEmails = page.getByTestId('dnd-item-1');
            this.deploy = page.getByTestId('dnd-item-5');
         
        // Toggle Buttons
            this.boldBtn = page.getByText('B', { exact: true });
            this.italicBtn = page.getByText('I', { exact: true });
            this.underlineBtn = page.getByText('U', { exact: true });
            this.notificationsToggle = page.getByTestId('toggle-notifications');
            this.notificationsSlider = page.locator('.switch-slider');

    }


}

module.exports = {InteractionsPage};
