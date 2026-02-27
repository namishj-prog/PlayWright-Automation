const {test}=require('@playwright/test');
const {BottomFormPage}=require('../pages/BottomFormPage');

test('Fill all sections and submit',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    const form=new BottomFormPage(page);
    await form.submitSection1('Hello Section 1');
    await form.submitSection2('Hello Section 2');
    await form.submitSection3('Hello Section 3');
});