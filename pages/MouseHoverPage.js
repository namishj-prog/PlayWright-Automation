class MouseHoverPage{
    constructor(page){
        this.page=page;
        this.pointMe=page.locator("button:has-text('Point Me')");
    }
    async hoverButton(){
        await this.pointMe.hover();
        await this.page.screenshot({path:'screenshots/mouseHover.png'});
    }
}
module.exports={MouseHoverPage};