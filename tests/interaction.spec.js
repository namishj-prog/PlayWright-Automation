const {test}=require('@playwright/test');
const {MouseHoverPage}=require('../pages/MouseHoverPage');
const {DoubleClickPage}= require('../pages/DoubleClickPage');
const {DragDropPage}= require('../pages/DragDropPage');
const {SliderPage}= require('../pages/SliderPage');
const {DropdownPage}= require('../pages/DropdownPage');
const {LinksPage}= require('../pages/LinksPage');

test('All Interaction Sections',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    const mouse = new MouseHoverPage(page);
    const doubleClick = new DoubleClickPage(page);
    const drag = new DragDropPage(page);
    const slider = new SliderPage(page);
    const dropdown = new DropdownPage(page);
    const links = new LinksPage(page);

    await mouse.hoverButton();
    await doubleClick.performDoubleClick();
    await drag.performDragAndDrop();
    await slider.moveSlider();
    await dropdown.selectItem();
    await links.openApple();
    await links.openLenovo();
    await links.openDell();

    await links.openBrokenLinks();
});