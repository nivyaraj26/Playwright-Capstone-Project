
class ShoppingUtils {
    constructor(shoppingPage) {
        this.shoppingPage = shoppingPage;
    }

    // Product Selection
    async productSelection(product) {
        const page = this.shoppingPage.page;

        await page.goto('https://playwrightlab.github.io/');

        await this.shoppingPage.product.nth(0).click();
    }

    // Checkout
    async checkOut(shipping) {
        await this.shoppingPage.fullname.fill(shipping.fullName);
        await this.shoppingPage.address.fill(shipping.address);
        await this.shoppingPage.city.fill(shipping.city);
        await this.shoppingPage.pincode.fill(shipping.pincode);
        await this.shoppingPage.phone.fill(shipping.phone);
    }

    // Payment
    async payment(paymentMethod) {
        await this.shoppingPage.paybtn.click();

        if (paymentMethod === 'cod') {
            await this.shoppingPage.cod.click();
        }

        await this.shoppingPage.placeorderbtn.click();
    }

    // Get Order Details
    async getOrderDetails() {
        const orderId = await this.shoppingPage.orderid.textContent();

        return orderId.trim();
    }

    // Continue Shopping
    async continueShopping() {
        await this.shoppingPage.ctnubtn.click();
    }

    // Complete Shopping Flow
    
    async shoppingflow(shipping, payment) {

        await this.productSelection(shipping.product);

        await this.checkOut(shipping);

        await this.payment(payment.paymentMethod);

        const orderId = await this.getOrderDetails();

        return orderId;
    }

}

module.exports = { ShoppingUtils };
