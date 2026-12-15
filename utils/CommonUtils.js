
class CommonUtils {

    constructor(page) {
        this.page = page;
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('domcontentloaded');
    }

    async refreshPage() {
        await this.page.reload();
    }

    async getCurrentUrl() {
        return this.page.url();
    }

}

module.exports = { CommonUtils };
