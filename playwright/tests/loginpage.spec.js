//handling demoblaze

import{test,expect} from '@playwright/test';

test('handling demoblaze loginpage',async function({page}){

    //browser launch
    await page.goto('https://www.demoblaze.com/')

    //title&url
    console.log(await page.title())
    console.log(await page.url())

    //assertion
    await expect(page).toHaveTitle('STORE')
    await expect (page).toHaveURL('https://www.demoblaze.com/')

    //click on logintext
    await page.locator('[id="login2"]').click()

    //fill username
    await page.locator('#loginusername').fill('steffidhanish')

    //password
    await page.locator('[id=loginpassword]').fill('dhanish123')

    //login button
    await page.locator('[onclick="logIn()"]').click()
    await page.waitForTimeout(2000)

    //Assertion
    await expect(page.locator('[id="logout2"]')).toBeVisible()
    await page.waitForTimeout(2000)

    //find the multiple web($$)

    let linkText = await page.$$('//a')
    console.log(linkText)

    for(const element of linkText){
        let text = await element.textContent()
        console.log(text.trim())
    }

    //products

    let listOfProducts = await page.$$('//div//h4//a')
    console.log(listOfProducts)

    for(const product of listOfProducts){
        let text = await product.textContent()
        console.log(text)
    }
})




