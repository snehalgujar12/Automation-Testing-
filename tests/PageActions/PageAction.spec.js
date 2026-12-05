const { PageObject } = require('../PageObjects/PageObject.spec');

class PageAction extends PageObject {
    constructor(page, expect) {
        super(page, expect);
    }

    async enterusername(username) {
        await this.username.fill(username);
    }

    async enterpassword(password) {
        await this.password.fill(password);
    }

    async clickloginbutton() {
        await this.loginbutton.click();
    }

    async clickaddtocart() {
        await this.addtocart.click();
    }

    async clickaddtocarticon() {
        await this.addtocarticon.click();
    }

    async clickcheckout() {
        await this.checkout.click();
    }

    async enterfirstname(firstname) {
        await this.firstname.fill(firstname);
    }

    async enterlastname(lastname) {
        await this.lastname.fill(lastname);
    }

    async enterzipcode(zipcode) {
        await this.zipcode.fill(zipcode);
    }

    async clickcontinue() {
        await this.continue.click();
    }

    async clickfinish() {
        await this.finish.click();
    }

    async clickbacktohome() {
        await this.backtohome.click();
    }
}

module.exports = { PageAction };