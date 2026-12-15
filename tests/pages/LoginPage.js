    
class LoginPage {
    constructor(page) {
        this.page = page;

        // Login locators
        this.email = page.locator('#loginEmail');
        this.password = page.getByPlaceholder('Enter your password');
        this.loginButton = page.getByRole('button', {name: 'Sign In'});
        this.loginMessage = page.locator('#welcomeTitle');

        // Logout locator
        this.logoutButton = page.locator('#logoutBtn');
    }
}

module.exports = { LoginPage };
