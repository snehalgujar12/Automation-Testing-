export class BaseClass{
    constructor(page,expect){
// create baseclass and constructor 
        this.page=page //page is a Playwright object that represents a browser tab or page.
        this.expect=expect //expect is a Playwright assertion function. We use it to verify whether the actual result matches the expected result.
    }

    //url 
    async launchbrowserandgotourl(url){
        await this.page.goto(url)
    }
    async waitforsometime(time){
        await this.page.waitForTimeout(time)
    }
    async closebrowser(){
        await this.page.close()
    }
}