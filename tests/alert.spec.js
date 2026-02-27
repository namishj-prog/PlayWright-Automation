const {test}=require('@playwright/test');
const {AlertPage}=require('../pages/AlertPage');

test('Handle all alerts',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');
const alertPage=new AlertPage(page);
await alertPage.handleSimpleAlert();
await alertPage.handleConfirmAlert();
await alertPage.handlePromptAlert();
await alertPage.handleNewTab();
await alertPage.handlePopupWindow();
});