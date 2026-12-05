const { BaseClass } = require('../BaseLibrary/BaseClass.spec');

class PageObject extends BaseClass {
    constructor(page, expect) {
        super(page, expect);

        // XPath locators for SauceDemo
        this.username = this.page.locator("xpath=//input[@id='user-name']");
        this.password = this.page.locator("xpath=//input[@id='password']");
        this.loginbutton = this.page.locator("xpath=//input[@id='login-button']");
        this.addtocart = this.page.locator("xpath=//button[@id='add-to-cart-sauce-labs-backpack']");
        this.addtocarticon = this.page.locator("xpath=//div[@id='shopping_cart_container']/a");
        this.checkout = this.page.locator("xpath=//button[@data-test='checkout']");
        this.firstname = this.page.locator("xpath=//input[@id='first-name']");
        this.lastname = this.page.locator("xpath=//input[@id='last-name']");
        this.zipcode = this.page.locator("xpath=//input[@id='postal-code']");
        this.continue = this.page.locator("xpath=//input[@id='continue']");
        this.finish = this.page.locator("xpath=//button[text()='Finish']");
        this.backtohome = this.page.locator("xpath=//button[@id='back-to-products']");
    }
}

module.exports = { PageObject };