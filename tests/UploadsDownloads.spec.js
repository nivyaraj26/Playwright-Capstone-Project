
const { test, expect } = require('./fixtures/test-fixtures');
test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASE_URL);
});

test('Multiple File Upload', async ({ uploadsDownloadsUtils }) => {
    
    const result = await uploadsDownloadsUtils.verifyMultipleFileUpload();

    console.log('Selected Files:', result.selectedFiles);
    console.log('Upload Status:', result.uploadStatus);

    expect(result.selectedFiles).toContain('sample1.png');
    expect(result.selectedFiles).toContain('sample2.png');
    expect(result.uploadStatus).not.toBe('');
});



test('Download PDF', async ({ uploadsDownloadsUtils }) => {

    const result = await uploadsDownloadsUtils.verifyPdfDownload();

    console.log('Downloaded File:', result.fileName);

    expect(result.fileName).toBe('Playwright-Cheat-Sheet.pdf');
});




test('Open PDF', async ({ page, uploadsDownloadsUtils }) => {

    const result = await uploadsDownloadsUtils.verifyOpenPdf();

    console.log('PDF URL:', result.pdfUrl);
    console.log('PDF Status:', result.status);
    console.log('Popup Opened:', result.popupOpened);

    expect(result.pdfUrl).toContain('Playwright-Cheat-Sheet.pdf');
    expect(result.status).toBe(200);
    expect(result.popupOpened).toBe(true);
});
