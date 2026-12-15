
class LoginUtils {

    constructor(loginPage) {
        this.loginPage = loginPage;
        this.page = loginPage.page;
    }

    // Complete Login Flow
    async loginFlow(username, password) {
        await this.page.goto('/login.html');

        await this.loginPage.email.fill(username);
        await this.loginPage.password.fill(password);

        await this.loginPage.loginButton.click();

        await this.loginPage.loginMessage.waitFor({
            state: 'visible'
        });

        return await this.loginPage.loginMessage.isVisible();
    }

    
    // Complete Logout Flow
    async logoutFlow() {

        await this.page.goto('/login.html');

        await this.loginPage.logoutButton.waitFor({
            state: 'visible'
        });

        await this.loginPage.logoutButton.click();

        await this.loginPage.logoutButton.waitFor({
            state: 'hidden'
        });

        return !(await this.loginPage.logoutButton.isVisible());
    }
}

module.exports = { LoginUtils };
