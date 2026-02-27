const { test, expect } = require('@playwright/test');
const { FormPage } = require('../pages/FormPage');
const testData = require('../test_data/formData.json');

test.describe("Form Section - Data Driven Test",()=>{
  test("Fill form",async({page})=>{
    const formPage=new FormPage(page);
    const user=testData.validUser;

    await formPage.goto();
    await formPage.FillForm(user);

    await expect(formPage.name).toHaveValue(user.name);
    await expect(formPage.email).toHaveValue(user.email);
    await expect(formPage.phone).toHaveValue(user.phone);
    await expect(formPage.addressText).toHaveValue(user.address);

    await page.screenshot({
      path: "screenshots/filledForm.png",
    });
  });
});