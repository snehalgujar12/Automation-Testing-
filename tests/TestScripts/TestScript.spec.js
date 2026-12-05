const {test,expect}=require("@playwright/test");
const {PageAction}=require('../PageActions/PageAction.spec.js')// create method for PageAction

test.describe('saucedemo',() =>{

    test('Sauce Demo test',async ({page})=>{

        const pageActionRef= new PageAction(page,expect);//write all filled data in the method of PageAction

        await pageActionRef.launchbrowserandgotourl('https://www.saucedemo.com/')
        await pageActionRef.enterusername('standard_user');
        await pageActionRef.enterpassword('secret_sauce');
        await pageActionRef.clickloginbutton();
        await pageActionRef.waitforsometime(3000);
        await pageActionRef.clickaddtocart();
        await pageActionRef.clickaddtocarticon();
        await pageActionRef.clickcheckout();
        await pageActionRef.enterfirstname('snehal');
        await pageActionRef.enterlastname('gujar');
        await pageActionRef.enterzipcode('413512');
        await pageActionRef.clickcontinue();
        await pageActionRef.clickfinish();
        await pageActionRef.clickbacktohome();
    });
});

