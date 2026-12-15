const { faker } = require('@faker-js/faker');

class FramesWindowsUtils {
    constructor(framesWindowsPage) {
        this.framesWindowsPage = framesWindowsPage;
    }

    async verifyIframeForm() {
        const page = this.framesWindowsPage;

        // Fill Name
        // Scroll iframe into view
        await page.page.locator('#frames').scrollIntoViewIfNeeded();

        // Wait for iframe content to load
        await page.practiceIframe.locator('body').waitFor();

        const name = faker.person.firstName();
        const message = faker.lorem.sentence();
        await page.iframeName.fill(name);

        // Fill Message
        await page.iframeMessage.fill(message);

        // Select Priority
        await page.iframePriority.selectOption('medium');

        // Check Urgent
        await page.iframeUrgent.check();

        // Submit Form
        await page.iframeSubmit.click();

        // Capture Submission Result
        const result = await page.practiceIframe.locator('body').innerText();

        return {
            
            submitted: result.includes('Submitted!'),
            name: result.includes(`Name: ${name}`),
            priority: result.includes('Priority: medium'),
            urgent: result.includes('Urgent: true'),
            message: result.includes(message)
        
        };
    }
           
    async verifyNestedFrames() {
        const page = this.framesWindowsPage;

        // Scroll Nested Frames into view
        await page.page.getByTestId('nested-frames-card')
            .scrollIntoViewIfNeeded();

        // Wait for inner frame
        await page.nestedFrameName.waitFor();

        // Generate Faker Data
        const name = faker.person.firstName();
        const message = faker.lorem.sentence();

        // Fill Form
        await page.nestedFrameName.fill(name);
        await page.nestedFrameMessage.fill(message);

        // Submit
        await page.nestedFrameSubmit.click();

        // Get Result
        const result = await page.nestedFrameResult.innerText();

        return {
            submitted: result.includes('Submitted!'),
            name: result.includes(`Name: ${name}`),
            message: result.includes(message)
        };
    }

    async verifyNewTab() {
        const page = this.framesWindowsPage;

        await page.page.locator('#frames').scrollIntoViewIfNeeded();

        const newTabPromise = page.page.waitForEvent('popup');

        await page.newTabButton.click();

        const newTab = await newTabPromise;

        await newTab.waitForLoadState();

        const result = {
            opened: !newTab.isClosed(),
            url: newTab.url(),
            title: await newTab.title()
        };

        console.log('New Tab Details:', result);

        await newTab.close();

        return result;
    }

    async verifyPopupWindow() {
        const page = this.framesWindowsPage;

        await page.page.locator('#frames').scrollIntoViewIfNeeded();

        const popupPromise = page.page.waitForEvent('popup');

        await page.popupButton.click();

        const popup = await popupPromise;

        await popup.waitForLoadState();

        const result = {
            opened: !popup.isClosed(),
            url: popup.url(),
            title: await popup.title()
        };

        console.log('Popup Window Details:', result);

        await popup.close();

        return result;
    }

    async verifyPrintDialog() {
        const page = this.framesWindowsPage;

        await page.page.locator('#frames').scrollIntoViewIfNeeded();

        // Track whether window.print() is called
        await page.page.evaluate(() => {
            window.printCalled = false;
            window.print = () => {
                window.printCalled = true;
            };
        });

        await page.printButton.click();

        const printCalled = await page.page.evaluate(() => window.printCalled);

        

        return {
            printTriggered: printCalled
        };
    }

}

module.exports = { FramesWindowsUtils };
