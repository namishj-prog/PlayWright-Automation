class DragDropPage{
    constructor(page){
        this.page=page;
        this.dragItem=page.locator("#draggable");
        this.dropTarget=page.locator("#droppable");
    }
    async performDragAndDrop(){
        await this.dragItem.dragTo(this.dropTarget);
        await this.page.screenshot({path:'screenshots/dragDrop.png'});
    }
}
module.exports={DragDropPage};