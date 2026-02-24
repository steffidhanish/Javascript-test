import{test,expect} from '@playwright/test'

test('handling upload files',async function({page}){

    //browser launch
    await page.goto("https://testautomationpractice.blogspot.com/")

    //scroll
  //  await page.evaluate(()=>{
    //    window.scroll(0,250)
    //})

    await page.locator('[id="singleFileInput"]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(3000)

    //single file
    await page.locator('[id="singleFileInput"]').setInputFiles("C:/Users/steff/Desktop/project playwright.txt")
    await page.waitForTimeout(3000)

    //multiple files
    await page.locator('[id="multipleFilesInput"]').setInputFiles(['C:/Users/steff/Desktop/project playwright.txt' ,
        'C:/Users/steff/Desktop/New Text Document.txt'
    ])

    await page.waitForTimeout(3000)
})