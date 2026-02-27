class AlertPage{
    constructor(page){
        this.page=page;
        this.simpleAlert=page.locator("button:has-text('Simple Alert')");
        this.confirmAlert=page.locator("button:has-text('Confirmation Alert')");
        this.promptAlert=page.locator("button:has-text('Prompt Alert')");
        this.newTab=page.locator("button:has-text('New Tab')");
        this.popupWindow=page.locator("button:has-text('Popup Windows')");
    }
    async handleSimpleAlert(){
        await this.simpleAlert.click();
        await this.page.waitForTimeout(3000);
        await this.page.screenshot({path:'screenshots/alerts/simpleAlert.png'});
    }
    async handleConfirmAlert(){
        await this.confirmAlert.click();
        await this.page.waitForTimeout(3000);
        await this.page.screenshot({path:'screenshots/alerts/confirmAlert.png'});
    }
    async handlePromptAlert(){
        await this.promptAlert.click();
        await this.page.waitForTimeout(3000);
        await this.page.screenshot({path:'screenshots/alerts/promptAlert.png'});
    }
     async handleNewTab(){
        await this.newTab.click();
        await this.page.waitForTimeout(2000);
        const pages=this.page.context().pages();
        const newPage=pages[pages.length-1];
        await newPage.waitForLoadState();
        await newPage.screenshot({path:'screenshots/newTab.png'});
        await newPage.close();
    }

    async handlePopupWindow(){
        await this.popupWindow.click();
        await this.page.waitForTimeout(2000);
        const pages=this.page.context().pages();
        const newPage=pages[pages.length-1];
        await newPage.waitForLoadState();
        await newPage.screenshot({path:'screenshots/popupWindow.png'});
        await newPage.close();
    }

}

module.exports={AlertPage};