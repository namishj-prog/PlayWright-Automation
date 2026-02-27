class BottomFormPage{
    constructor(page){
        this.section1Input=page.locator('form').nth(0).locator('input[type="text"]');
        this.section1Submit=page.locator('form').nth(0).locator('input[type="submit"]');
        this.section2Input=page.locator('form').nth(1).locator('input[type="text"]');
        this.section2Submit=page.locator('form').nth(1).locator('input[type="submit"]');
        this.section3Input=page.locator('form').nth(2).locator('input[type="text"]');
        this.section3Submit=page.locator('form').nth(2).locator('input[type="submit"]');
    }
    async submitSection1(text){
        await this.section1Input.fill(text);
        await this.section1Submit.click();
    }
    async submitSection2(text){
        await this.section2Input.fill(text);
        await this.section2Submit.click();
    }
    async submitSection3(text){
        await this.section3Input.fill(text);
        await this.section3Submit.click();
    }
}
module.exports={BottomFormPage};