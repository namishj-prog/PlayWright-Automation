class DoubleClickPage {
    constructor(page){
        this.page = page;
        this.doubleClickBtn = page.locator("button[ondblclick='myFunction1()']");
        this.field2 = page.locator("#field2");
    }
    async performDoubleClick(){
        await this.doubleClickBtn.waitFor({ state: 'visible' });
        await this.doubleClickBtn.dblclick();
        await this.page.screenshot({ path: 'screenshots/doubleClick.png' });
    }
    async verifyTextCopied(){
        await this.page.waitForTimeout(1000);
        const value = await this.field2.inputValue();
        console.log("Field2 Value:", value);
    }
}
module.exports = { DoubleClickPage };