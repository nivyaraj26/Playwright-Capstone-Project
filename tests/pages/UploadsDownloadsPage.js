
class UploadsDownloadsPage {
    constructor(page) {
        this.page = page;

        // Multiple File Upload
        this.multiUploadCard = page.getByTestId('multi-upload-card');
        this.multiFileInput = page.getByTestId('multi-file-input');
        this.multiFileList = page.getByTestId('multi-file-list');
        this.multiUploadBtn = page.getByTestId('multi-upload-btn');
        this.multiUploadStatus = page.getByTestId('multi-upload-status');

        // Downloads
        this.pdfDownloadCard = page.getByTestId('pdf-download-card');
        this.downloadPdfBtn = page.getByTestId('download-pdf-btn');
        this.openPdfBtn = page.getByTestId('open-pdf-btn');

    }
}

module.exports = { UploadsDownloadsPage };
