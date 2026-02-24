//handling date picker

import{test,expect} from '@playwright/test'

test('handling date picker',async function({page}){

    //browser launch
    await page.goto('https://www.redbus.in/')

    //click on date pickerr
    await page.locator('[aria-haspopup="dialog"]').click()

    //target
    const selectedDate = "15"
    const selectedMonth ="Agust"
    const selectedYear = "2028"

    //let curretMonth = await page.locator('[class="monthYear___f6ba90"]').textcontent()
    //console.log(curreentMonth)

    //loop
    while(true){
        let currentMonth = await page.locator('[class="monthYear___f6ba90"]').textContent()
        console.log(currentMonth)
        if(currentMonth.includes(selectedMonth) && currentMonth.includes(selectedYear)){
          break
        }
        await page.click('[class="icon icon-arrow arrow___d574fb right___8f9055 "]') //next
    }
    await page.waitforTimeout(3000)

    
    //date approach1
    await page.locator('//span[text()="15"]')
    await page.waitforTimeout(3000)

    //approach2
    let dates = await page.$$("//ul//div//li//div//div//span")

    for(const dt of dates){
        let date= await dt.textContent()

        if(date == selectedDate){
            await dt.click()
            break
        }
    }
    await page.waitforTimeout(3000)
})