//handling assertions

const{test,expect} = require('@playwright/test')

test('handling assertions',async function({page}){

    //browser launch
    await page.goto('https://testautomationpractice.blogspot.com/')

    //name
    await page.locator('[id="name"]').fill(steffi)

    //asserts
    await expect(page.locator('[id="name"]')).toBeVisible()
    await expect.soft(page.locator('[id="name"]')).toBeEmpty()
    await expect(page.locator('[id="name"]')).toBeEnabled()
    await expect(page.locator('[id="name"]')).toBeEditable()

})

test('handling radio and checkboxes',async({page}) => {
     //browser launch
     await page .goto('https://testautomationpractice.blogspot.com/')

     //radio button
     await page.locator('[id="female"]').click()

     //assert
     await expect(page.locator('[id="female"]')).toBeChecked()
     await page.locator('//label [ text() = "Male" ]').check()

     //assert
     await expect(await page.locator('//label [ text() = "Male" ]')).isChecked().tobeTruthy()

})

test.only('handling check boxes'),async function({page}){

    //browser launch
    await page .goto('https://testautomationpractice.blogspot.com/')

    //single checkboxes
    await page.locator('[id="sunday"]').check()
    await page.waitForTimeout(3000)

    //assert
    await expect(await page.locator('[id="sunday"]')).toBeChecked()
    await expect(await page.locator('[id="sunday"]')).isChecked().toBeTruthy()

    //multiple checkboxes
    let multiplechecks =[
        page.locator('[id="tuesday"]'),
        page.locator('[id="thursday"]'),
        page.locator('label:has-text("Saturday")')
    ]

    for (const element of MultipleChecks){
        await element.Check()
        await page.WaitForTimeout(2000)
        await expect(element).toBeCheck()
    }

    //approach 2
    
    let CheckBoxes =await page.$$('//div//label[ @class="form-check-label"]')

    for(const element of checkBoxes){
        let text = await element.textContent()

        if(text.trim() == "Tuesday" || text.trim() == "Thursday" || text.trim() == "Saturday")
            await element.check()
    
    }}
 //uncheck

 let CheckBoxes =await page.$$('//div//label[ @class="form-check-label"]')

    for(const element of checkBoxes){
        let text = await element.textContent()

        if(text.trim() == "Tuesday" || text.trim() == "Thursday" || text.trim() == "Saturday")
            await element.uncheck() 
    }
    