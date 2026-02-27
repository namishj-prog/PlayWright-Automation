class PaginationPage{
	constructor(page){
		this.page = page
		this.rows = page.locator('table#productTable tbody tr')
		this.nextBtn = page.locator('button:has-text("Next")')
	}
	async selectByName(name){
		const count = await this.rows.count()
		for(let i=0;i<count;i++){
			const product = await this.rows.nth(i).locator('td').nth(1).innerText()
			if(product === name){
				await this.rows.nth(i).locator('input[type="checkbox"]').check()
				await this.page.screenshot({path:`screenshots/${name}.png`})
				return true
			}
		}
		return false
	}
	async selectItem(name){
		let found = await this.selectByName(name)
		while(!found){
			const disabled = await this.nextBtn.getAttribute('disabled')
			if(disabled !== null) break
			await this.nextBtn.click()
			found = await this.selectByName(name)
		}
	}
}
module.exports = {PaginationPage}