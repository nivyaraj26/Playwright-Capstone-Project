
class NetworkAPIPage {
    constructor(page) {
        this.page = page;

        // GET Users API
        this.fetchUsersButton = page.getByTestId('fetch-users-btn');
        this.fetchUsersStatus = page.getByTestId('fetch-users-status');
        this.fetchUsersResult = page.getByTestId('fetch-users-result');

        // POST API
        this.postTitle = page.getByTestId('post-title');
        this.postBody = page.getByTestId('post-body');
        this.submitPostButton = page.getByTestId('submit-post-btn');
        this.postStatus = page.getByTestId('post-status');
        this.postResult = page.getByTestId('post-result');


        // Error responses
        this.error400 = page.getByTestId('api-error-400');
        this.error401 = page.getByTestId('api-error-401');
        this.error403 = page.getByTestId('api-error-403');
        this.error404 = page.getByTestId('api-error-404');
        this.error500 = page.getByTestId('api-error-500');
        this.errorResult = page.getByTestId('error-api-result');
    }
}

module.exports = { NetworkAPIPage };
