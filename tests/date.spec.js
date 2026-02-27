const { test, expect } = require('@playwright/test');
const DatePickerPage = require('../pages/DatePickerPage');
test.describe('Date Picker Test', () => {
    test('should test date range', async ({ page }) => {
        await page.goto('https://testautomationpractice.blogspot.com/');
        const dp = new DatePickerPage(page);
        await dp.setStartDate('2026-02-01');
        await dp.setEndDate('2026-02-27');
        await dp.clickSubmit();
        const result = await dp.getResult();
        console.log(result);
        await expect(result).toContain('26');
    });
});
