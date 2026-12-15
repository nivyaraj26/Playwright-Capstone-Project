
class FramesWindowsPage {
    constructor(page) {
        this.page = page;

        // Cards
        this.iframeCard = page.getByTestId('iframe-card');
        this.nestedFramesCard = page.getByTestId('nested-frames-card');
        this.externalIframeCard = page.getByTestId('external-iframe-card');
        this.windowCard = page.getByTestId('window-card');

        // iFrames
        this.practiceIframe = page.frameLocator('[data-testid="practice-iframe"]');
        this.nestedFramesIframe = page.frameLocator('[data-testid="nested-frames-iframe"]');
        this.externalIframe = page.frameLocator('[data-testid="external-iframe"]');

        // Window buttons
        this.newTabButton = page.getByTestId('new-tab-btn');
        this.popupButton = page.getByTestId('popup-btn');
        this.printButton = page.getByTestId('print-btn');
        
        // iFrame form elements
        this.iframeName = this.practiceIframe.getByPlaceholder('Enter your name');
        this.iframeMessage = this.practiceIframe.locator('textarea');
        this.iframePriority = this.practiceIframe.locator('select');            
        this.iframeUrgent = this.practiceIframe.locator('input[type="checkbox"]');
        this.iframeSubmit = this.practiceIframe.getByRole('button', { name: 'Submit' });
        this.iframeReset = this.practiceIframe.getByRole('button', { name: 'Reset' });

        // Nested Frames
        this.nestedFramesIframe = page.frameLocator('[data-testid="nested-frames-iframe"]');
        this.nestedInnerFrame = this.nestedFramesIframe.frameLocator('[data-testid="inner-frame"]');            this.nestedFrameName = this.nestedInnerFrame.getByTestId('iframe-input-name');
        this.nestedFrameMessage = this.nestedInnerFrame.locator('textarea');
        this.nestedFrameSubmit = this.nestedInnerFrame.getByRole('button', { name: 'Submit' });
        this.nestedFrameResult = this.nestedInnerFrame.getByTestId('iframe-result');
        }

    }    

           
module.exports = { FramesWindowsPage };
