const {test} = require('@playwright/test')
const {PaginationPage} = require('../pages/PaginationPage')
test('Select items from pagination table',async({page})=>{
	await page.goto('https://testautomationpractice.blogspot.com/')
	const pagination = new PaginationPage(page)
	await pagination.selectItem('Laptop')
	await pagination.selectItem('Smartwatch')
})