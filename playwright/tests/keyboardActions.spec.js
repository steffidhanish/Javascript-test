import{test,except} from '@playwright/test'

test('handling keyboard actions',async function({page}){

    //browser launch
    await page.goto('https://gotranscript.com/text-compare')
    await page.locator('[name="text1"]').scrollIntoViewIfNeeded()

    //fill
    await page.locator('[name="text1"]').fill('javascript with playwright')
    await page.waitForTimeout(2000)

    //control+A
    await page.keyboard.press('Control+A')
    await page.waitForTimeout(2000)

    //control+C
    await page.keyboard.press('Control+C')
    await page.waitForTimeout(2000)

    //tab              
    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab')

    //control+V
    await page.keyboard.press('Control+V')
    await page.waitForTimeout(2000)

    //compare
    for(let i =0 ; i<5 ;i++){
        await page.keyboard.press('Tab')
    }

    //enter
    await page.keyboard.press('Enter')
    await page.waitForTimeout(2000)

    //pause
    await page.pause()
})