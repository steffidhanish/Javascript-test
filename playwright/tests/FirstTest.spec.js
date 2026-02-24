//handling my first test case

import{test,expect} from 'playwright/test'

test('handling facebook web app',async({page})=>{   //fixture

    //browser launch
    await page.goto('https://www.facebook.com')

    //title & URL
    let title = await page.title()  //facebook - login or signup
    console.log(title)

    console.log(await page.url())

    //assertion
    await expect(page).toHaveTitle('Facebook – log in or sign up')
    await expect(page).toHaveURL('https://www.facebook.com/')

});