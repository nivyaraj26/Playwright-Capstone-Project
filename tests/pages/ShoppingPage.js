
class ShoppingPage {
    constructor(page) {
        this.page = page;

        // Product Selection
        this.product = page.getByTestId('buy-now-lamborghini');

        // Checkout Form
        this.fullname = page.locator('#shopFullName');
        this.address = page.locator('#shopAddress');
        this.city = page.getByRole('textbox', { name: 'City' });
        this.pincode = page.getByLabel('Pincode');
        this.phone = page.locator('#shopPhone');

        // Payment
        this.paybtn = page.getByTestId('shop-to-payment');
        this.cod = page.getByTestId('pay-option-cod');
        this.placeorderbtn = page.getByText('Place Order');

        // Order Confirmation
        this.successmsg = page.getByText('Order Placed Successfully!');
        this.orderid = page.getByTestId('shop-order-id');
        this.ctnubtn = page.getByText('Continue Shopping');
    }
}

module.exports = { ShoppingPage };
