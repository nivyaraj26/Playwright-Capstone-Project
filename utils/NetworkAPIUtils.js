
class NetworkAPIUtils {
    constructor(networkAPIPage) {
        this.networkAPIPage = networkAPIPage;
    }

    async verifyFetchUsersAPI() {
        const page = this.networkAPIPage.page;

        // Mock the GET request
        await page.route('https://jsonplaceholder.typicode.com/users', async route => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify([
                    {
                        id: 1,
                        name: 'Test User',
                        username: 'testuser',
                        email: 'test@example.com'
                    },
                    {
                        id: 2,
                        name: 'Second User',
                        username: 'seconduser',
                        email: 'second@example.com'
                    }
                ])
            });
        });

        const responsePromise = page.waitForResponse(response =>
            response.url().includes('jsonplaceholder.typicode.com/users') &&
            response.request().method() === 'GET'
        );

        await this.networkAPIPage.fetchUsersButton.click();

        const response = await responsePromise;

        await page.waitForFunction(() => {
            const element = document.querySelector(
                '[data-testid="fetch-users-result"]'
            );

            return element && !element.textContent.includes('Click to fetch...');
        });

        return {
            status: response.status(),
            successful: response.ok(),
            resultText: await this.networkAPIPage.fetchUsersResult.innerText(),
            statusText: await this.networkAPIPage.fetchUsersStatus.innerText()
        };
    }

    async verifySubmitPostAPI() {
        const page = this.networkAPIPage.page;

        await this.networkAPIPage.postTitle.fill('Playwright Test Post');
        await this.networkAPIPage.postBody.fill(
            'This is a test post created using Playwright API interception.'
        );

        // Capture the POST request and mock its response.
        const postRequestPromise = page.waitForRequest(request =>
            request.method() === 'POST'
        );

        const postResponseRoute = async route => {
            if (route.request().method() === 'POST') {
                await route.fulfill({
                    status: 201,
                    contentType: 'application/json',
                    body: JSON.stringify({
                        id: 101,
                        title: 'Playwright Test Post',
                        body: 'This is a test post created using Playwright API interception.'
                    })
                });
            } else {
                await route.continue();
            }
        };

        await page.route('**/*', postResponseRoute);

        try {
            await this.networkAPIPage.submitPostButton.click();

            const request = await postRequestPromise;

            await page.waitForFunction(() => {
                const element = document.querySelector(
                    '[data-testid="post-result"]'
                );

                return element &&
                    !element.textContent.includes('Submit to see response...');
            });

            return {
                method: request.method(),
                requestBody: request.postData(),
                statusText: await this.networkAPIPage.postStatus.innerText(),
                resultText: await this.networkAPIPage.postResult.innerText()
            };
        } finally {
            await page.unroute('**/*', postResponseRoute);
        }
    }


    async verifyErrorResponses() {
        const errorButtons = [
            { code: '400', button: this.networkAPIPage.error400 },
            { code: '401', button: this.networkAPIPage.error401 },
            { code: '403', button: this.networkAPIPage.error403 },
            { code: '404', button: this.networkAPIPage.error404 },
            { code: '500', button: this.networkAPIPage.error500 }
        ];

        const results = [];

        for (const item of errorButtons) {
            await item.button.click();

            await this.networkAPIPage.errorResult.waitFor({
                state: 'visible'
            });

            const resultText =
                await this.networkAPIPage.errorResult.innerText();

            results.push({
                code: item.code,
                resultText,
                resultDisplayed: resultText.trim().length > 0
            });
        }

        return results;
    }
}

module.exports = { NetworkAPIUtils };
