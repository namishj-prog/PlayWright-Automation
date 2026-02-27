class DropdownPage {
    constructor(page){
        this.page = page;
        this.dropdownInput = page.locator("#comboBox");
        this.optionItem = page.getByText("Item 1", { exact: true });
    }
    async selectItem(){
        await this.dropdownInput.click();
        await this.optionItem.click();
        await this.page.screenshot({ path: 'screenshots/dropdown.png' });
    }
}
module.exports = {DropdownPage};