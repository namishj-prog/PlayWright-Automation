class LinksPage {
    constructor(page){
        this.page = page;
    }
    async openApple(){
        await this.page.goto("https://www.apple.com/");
        await this.page.waitForLoadState("domcontentloaded");
    }
    async openLenovo(){
        await this.page.goto("https://www.lenovo.com/in/en/", {
    waitUntil: "domcontentloaded",
    timeout: 60000
});
    }
    async openDell(){
        await this.page.goto("https://www.dell.com/en-in/lp/");
        await this.page.waitForLoadState("domcontentloaded");
        timeout: 60000
    }
    async openErrorPage(code){
        await this.page.goto(`http://www.deadlinkcity.com/error-page.asp?e=${code}`);
        await this.page.waitForLoadState("domcontentloaded");
    }
     async openBrokenLinks(){
        const errorCodes = [400,401,403,404,408,500,502,503];

        for (let code of errorCodes) {
            await this.page.goto(`http://www.deadlinkcity.com/error-page.asp?e=${code}`, {
                waitUntil: "domcontentloaded"
            });
            await this.page.screenshot({ path: `screenshots/error_${code}.png` });
        }
    }
}
module.exports = { LinksPage };