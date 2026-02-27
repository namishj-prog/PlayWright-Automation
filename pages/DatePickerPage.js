class DatePickerPage{
    constructor(page){
        this.page = page;

        this.startDate=page.locator('#start-date');
        this.endDate=page.locator('#end-date');
        this.submitBtn=page.locator('.submit-btn');
        this.resultText=page.locator('#result');
    }

    async setStartDate(date){
        await this.startDate.fill(date);
    }

    async setEndDate(date){
        await this.endDate.fill(date);
    }

    async clickSubmit(){
        await this.submitBtn.click();
    }

    async getResult(){
        return await this.resultText.textContent();
    }
}
module.exports = DatePickerPage;

