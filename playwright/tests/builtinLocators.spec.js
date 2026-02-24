//handling built in locators

const{test,expect} = require('@playwright/test')

test("handling built in locators",async function({page}){

    //browser launch
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    
    //alt
    await expect(page.getByAltText('company-branding')).toBeVisible()

    //placeholder
    await page.getByPlaceholder('Username').fill('Admin')
    await expect (page.getByPlaceholder('Password')).fill('admin123')

    //role
    await page.getByRole('button',{name : 'login'}).click()
    await page.waitfortimeout(5000)

    //text
    const username = await page.locator('[oxd-userdropdown-name]').textcontent()
    await expect(page.getByText(userName)).toBeVisible()

    //label
    await expect(page.getByLabel('Sidepanel')).toBevisible()

    //title
    await page.getByTitle('Help').click()
})