import{test,expect} from '@playwright/test'

test('handlinng mouse action',async({page})=>{

    //browser launch
    await page.goto.apply('https://testautomationpractice.blogspot.com/')

    //hover
    await page.locator('[class="dropbtn"]').hover()
    await page.waitForTimeout(3000)
    await page.locator('//a[text()="Laptops]').click()

    //scroll
    await page.locator('[id="field"]').scrollIntoViewIfNeeded()

    //double click
    await page.waitForTimeout(3000)
    await page.locator('[id="field"]').clear()
    await page.waitForTimeout(3000)
    await page.locator('[id="field"]').fill('steffi')
    await page.locator('//button[text()="Copy Text]').dblclick()
    await page.waitForTimeout(3000)
})


test('handling drag and drop',async function({page}){

    //browser launch
    await page.goto("https://testautomationpractice.blogspot.com/")

    //source
    let source = await page.locator('[id="draggable]')
    let target = await page.locator('[id="droppable]')

    //approach 1
    await page.dragAndDrop('[id="draggable]' , '[id="droppable]')
    await page.waitForTimeout(4000)

    //approach 2
    await source.dragTo(target)
    await page.waitForTimeout(3000)

    //approach 3
    await source.hover()
    await page.mouse.down()

    await target.hover()
    await page.mouse.up()
    await page.waitForTimeout(4000)


    //right click
    await target.click({button : "right"})
    await page.waitForTimeout(4000)

   //dailog
   await page.once('dialog',async a =>{
    await expect(a.message()).toContain('clicked : quit')
    await a.accept()
   })

   await page.click('//span[text()="Quit"]')
   await page.waitForTimeout(4000)

})