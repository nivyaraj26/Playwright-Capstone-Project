
const path = require('path');

class UploadsDownloadsUtils {
    constructor(uploadsDownloadsPage) {
        this.uploadsDownloadsPage = uploadsDownloadsPage;
    }

    async verifyMultipleFileUpload() {
        const page = this.uploadsDownloadsPage;

        await page.multiFileInput.setInputFiles([
            path.resolve(__dirname, '../test-data/sample1.png'),
            path.resolve(__dirname, '../test-data/sample2.png')
        ]);

        const selectedFiles = await page.multiFileList.innerText();

        await page.multiUploadBtn.click();

        const uploadStatus = await page.multiUploadStatus.innerText();

        return {
            selectedFiles,
            uploadStatus
        };
    }


    async verifyPdfDownload() {
        const page = this.uploadsDownloadsPage;
        
        await page.page.waitForTimeout(2000);
        const downloadPromise = page.page.waitForEvent('download');

        await page.downloadPdfBtn.click();
        
        await page.page.waitForTimeout(3000);

        const download = await downloadPromise;
        const fileName = download.suggestedFilename();

        return {
            fileName
        };
    }
    
    

    async verifyOpenPdf() {
        const page = this.uploadsDownloadsPage;

        // Wait for the new tab
        const popupPromise = page.page.waitForEvent('popup');

        // Wait for the PDF response from any tab
        const pdfResponsePromise = page.page.context().waitForEvent(
            'response',
            response => response.url().includes('Playwright-Cheat-Sheet.pdf')
        );

        // Click Open PDF
        await page.openPdfBtn.click();

        const [newPage, pdfResponse] = await Promise.all([
            popupPromise,
            pdfResponsePromise
        ]);

        return {
            pdfUrl: pdfResponse.url(),
            status: pdfResponse.status(),
            popupOpened: !newPage.isClosed()
        };
    }

}

module.exports = { UploadsDownloadsUtils };
