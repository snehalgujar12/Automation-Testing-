import { BaseClass } from "../BaseLibrary/BaseClass.spec";


export class PageObject extends BaseClass{
    constructor(page,expect){
        super(page,expect);
        // in pageobject we write all the xpath locators & we create obj here
        this.username=this.page.locator("xpath=//input[@id='user-name']")
        this.password=this.page.locator("xpath=//input[@id='password']")
        this.loginbutton=this.page.locator("xpath=//input[@id='login-button']")
        this.addtocart=this.page.locator("xpath=//button[@id='add-to-cart-sauce-labs-backpack']")
        this.addtocarticon=this.page.locator("xpath=//div[@id='shopping_cart_container']/a")
        this.checkout=this.page.locator("xpath=//button[@data-test='checkout']")
        this.firstname=this.page.locator("xpath=//input[@id='first-name']")
        this.lastname=this.page.locator("xpath=//input[@id='last-name']")
        this.zipcode=this.page.locator("xpath=//input[@id='postal-code']")
        this.continue=this.page.locator("xpath=//input[@id='continue']")
        this.finish=this.page.locator("xpath=//button[text()='Finish']")
        this.backtohome=this.page.locator("xpath=//button[@id='back-to-products']")
    }
}
//input[@id='user-name']
//input[@id='password']
//input[@id='login-button']
//div[@class='form_group'] /input[@id='user-name'] username xpath using parent
//div[@class='form_group']/input[@id='password']
//button[@id='add-to-cart-sauce-labs-backpack'] = add to cartbutton
//button[@id='remove-sauce-labs-backpack'] = Remove
//div[@class='form_group'] /input[@id='user-name'] username xpath using parent
//div[@class='form_group']/input[@id='password']
//div[@id='shopping_cart_container']/a = add to cart icon
//button[@data-test='checkout'] = checkout
//input[@id='first-name']
//input[@id='last-name']
//input[@id='postal-code']
//button[text()='Finish']
//input[@id='continue']