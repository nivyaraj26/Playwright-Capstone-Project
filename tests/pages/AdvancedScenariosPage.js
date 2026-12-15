
class AdvancedScenariosPage {
    constructor(page) {
        this.page = page;

        // API
        this.fetchDataButton = page.getByTestId('fetch-data-btn');
        this.apiResult = page.getByTestId('api-result');


}
}
module.exports = { AdvancedScenariosPage };
