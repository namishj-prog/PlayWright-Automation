class FormPage {
  constructor(page) {
    this.page = page;

    this.name = page.locator("#name");
    this.email = page.locator("#email");
    this.phone = page.locator("#phone");
    this.addressText = page.locator("#textarea");

    this.maleRadioButton = page.locator("#male");
    this.femaleRadioButton = page.locator("#female");

    this.dayCheckbox = (day) => this.page.getByLabel(day);

    this.countryDropdown = page.locator("#country");
    this.colorList = page.locator("#colors");
    this.sortedList = page.locator("#animals");
  }
  async goto() {
    await this.page.goto("https://testautomationpractice.blogspot.com/");
  }
  async FillForm(data){
    await this.name.fill(data.name);
    await this.email.fill(data.email);
    await this.phone.fill(data.phone);
    await this.addressText.fill(data.address);
    if(data.gender.toLowerCase()==="male"){
      await this.maleRadioButton.check();
    }else{
      await this.femaleRadioButton.check();
    }
    await this.dayCheckbox(data.day).check();

    await this.countryDropdown.selectOption({label:data.country});
    await this.colorList.selectOption({label:data.color});
    await this.sortedList.selectOption({label:data.animal});
  }
}

module.exports = {FormPage};