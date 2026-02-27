const { test } = require('@playwright/test')
const { FileUploadPage } = require('../pages/FileUploadPage')

test('Upload Single File', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/') 
    const uploadPage = new FileUploadPage(page)
    await uploadPage.uploadSingleFile('test_data/sample1.txt')
})
test('Upload Multiple Files', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    const uploadPage = new FileUploadPage(page)
    await uploadPage.uploadMultipleFiles([
        'test_data/sample1.txt',
        'test_data/sample2.txt'
    ])
})