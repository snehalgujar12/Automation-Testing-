class BaseClass {
    constructor(page, expect) {
        // page is a Playwright object that represents a browser tab or page.
        this.page = page;
        // expect is a Playwright assertion function used to verify actual vs. expected results.
        this.expect = expect;
    }

    async launchbrowserandgotourl(url) {
        await this.page.goto(url);
    }

    async waitforsometime(time) {
        await this.page.waitForTimeout(time);
    }

    async closebrowser() {
        await this.page.close();
    }
}

module.exports = { BaseClass };