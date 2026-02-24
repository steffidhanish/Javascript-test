import{test,expect}from '@playwright/test'

test ('handling single drop down'),async function({page}){
    

    //browser launch
    await page .goto("https://testautomationpractice.blogspot.com/")

    //single drop down
    await page.locator('[id="country"]').click()

    //1 visible text
    await page.locator('[id="country"]').selectOption('India')
    await page.waitForTimeout(3000)

    //2 label
    await page.locator('[id="country"]').selectOption({label:"Japan"})
    await page.waitForTimeout(3000)

    //3 value
    await page.locator('[id="country"]').selectOpttion({value:"france"})
    await page.waitForTimeout(3000)

    //index
    await page.locator('[id="country"]').selectOpttion({index:2})
    await page.waitForTimeout(3000)

    //assert
    let option1 = await page.locator('[id="country"] option')
    console.log(await option1.count())

    await expect(await option1).toHaveCount(10)

    let option2 = await page .$$('[id="country"]>option')
    console.log(option2.length)

    await expect(await option2.length).toBe(10)
}

//multiple dropdown

test ('handling multiple dropdown',async function({page}) {
  //browser launch

  await page .goto('https://testautomationpractice.blogspot.com/')

  //select multiple options
  await page.locator('[id="colors"]').selectOption(["Red","Yellow","Red","Green"])
  await page .waitForTimeout(3000)
})

//de select
await page.locator('[id="colors"]').selectOption([])
await page.waitForTimeout(3000)

//select duplicate
await page.locator('[id="colors"]').selectOption([{label:"Red"},{value:"green"},{value:"yellow"},{index:4},{index:6}])
await page.waitForTimeout(3000)