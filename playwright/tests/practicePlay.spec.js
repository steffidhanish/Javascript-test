import{test,expect} from '@playwright/test'
test('handling testing website', async function({page}){

    await page.goto('https://practice.expandtesting.com/login')
    await page.locator("#username").fill('practice')
    
    await page.locator("#password").fill('SuperSecretPassword')
    
    await page.locator("#submit-login").click()
    
    
    await expect(page.getByText("You logged into a secure area!")).toBeVisible()
})


test.only("handling practice demo login page",async function({page}){
    await page .goto("https://practicetestautomation.com/practice-test-login/")
    // await page.locator("[id='username']").fill("student")
    // await page.locator('[id="password"]').fill("Password123")
    // await page.locator('[id="submit"]').click()

    await page.getByRole("textbox",{name:"Username"}).fill("student")
    await page.getByRole("textbox",{name:"password"}).fill("password123")

    await page.locator(".btn").click()

    //username = no class
    //password=no class
    //submit = no name
    
    
})