class FileUploadPage{
    constructor(page){
        this.page = page
        this.singleUploadInput = page.locator('#singleFileInput')
        this.singleUploadBtn = page.locator('button:has-text("Upload Single File")')
        this.multiUploadInput = page.locator('#multipleFilesInput')
        this.multiUploadBtn = page.locator('button:has-text("Upload Multiple Files")')
    }
    async uploadSingleFile(filePath){
        await this.singleUploadInput.setInputFiles(filePath)
        await this.singleUploadBtn.click()
        await this.page.screenshot({ path: "screenshots/upload_single.png" })
    }
    async uploadMultipleFiles(filePaths){
        await this.multiUploadInput.setInputFiles(filePaths)
        await this.multiUploadBtn.click()
        await this.page.screenshot({ path: "screenshots/upload_multiple.png" })
    }
}
module.exports = { FileUploadPage }