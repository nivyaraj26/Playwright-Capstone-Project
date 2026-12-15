
const fs = require('fs');
const path = require('path');

class ScreenshotUtils {

    constructor(page) {
        this.page = page;
    }

    async captureScreenshot(fileName) {

        const directory = path.join(
            process.cwd(),
            'screenshots',
            'manual'
        );

        fs.mkdirSync(directory, { recursive: true });

        const filePath = path.join(
            directory,
            `${fileName}.png`
        );

        await this.page.screenshot({
            path: filePath,
            fullPage: true
        });

        return filePath;
    }
}

module.exports = { ScreenshotUtils };
