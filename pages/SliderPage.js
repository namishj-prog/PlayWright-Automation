class SliderPage{
    constructor(page){
        this.page = page;
        this.minHandle = page.locator(".ui-slider-handle").nth(0);
        this.maxHandle = page.locator(".ui-slider-handle").nth(1);
    }
    async moveSlider(){
        await this.minHandle.dragTo(this.maxHandle);
        await this.page.screenshot({ path: 'screenshots/slider.png' });
    }
}
module.exports = { SliderPage };