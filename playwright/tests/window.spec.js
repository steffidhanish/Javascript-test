import{test,expect,chromium,firefox,webkit} from "@playwright/test"

test("Handling multtiple windows",async ()=>{

    let browser = await chromium.launch({channel : 'msedge' , slowMo : 1500})

    //permission : ["geolocation"]
    let context = await browser.newContext()  //Incognito window

    let page1 = await context.newPage()    //Tab1

    //browser
    await page1.goto('https://www.demoblaze.com/')

    //title&url
    console.log(await page1.title())
    console.log(await page1.url())

    //Assertion
    await expect(page1).toHaveTitle('STORE')
    await expect(page1).toHaveURL('https://www.demoblaze.com/')

    //click on Login Linktext
    await  page1.locator('[id = "login2"]').click()


   //fill username
   await page1.locator('#loginusername').fill('stefffidhanish')

  //passworrd
  await page1.locator('id=loginpassword').fill('steffi123')

  //loginbutton
  await page1.locator('["onclick="login()"]').click()

  let page2 = await context.newPage()

  //browser launch
  await page2.goto('https://opensourcr-demo.oranngehrmlive.com/web/index.php/auth/login')

  //alt
  await expect(page2.getByAltText('company-branding')).toBeVisible()

  //placeholder
  await page2.getByPlaceholder('username').fill('Admin')
  await page2.getByPlaceholder('Password').fill('admin123')

  //role
  await page2.getByRole('button',{name : "Login "}).click()     
                  
    
})

test.only('handling SPA single page application',async ({browser})=>{

    let context = await browser.newContext()
    let page = await context.newPage()

    //browser launch
    await page.goto('https://opensourcr-demo.oranngehrmlive.com/web/index.php/auth/login')
    await page.waitForTimeout(3000)

    //Approach1
    let [newPage] = await Promise.all([
        context.waitForTimeout('page') ,
        page.click('//a[text()="OrangeHRM, Inc"]')
    ])

    //approach 2
    // await page.click('//a[text()="OrangeHRM,Inc]')
    // let newPage2 = await context.waitForEvent('Page')

    await newPage.loctor('[name="EmailHomePage"]').fill('steffiv808@gmail.com')
    await newPage.waitForTimeout(2000)

    await newPage.click('(//input[@name="action_request"])[1]')
    await newPage.goBack()
    await newPage.reload()
    await newPage.goForward()
    await newPage.bringToFront()
    await newPage.close()

    //Alt
    await expect(page.getByAltText('company-branding')).toBeVisible()

    //Placeholder
    await page2.getByPlaceholder('username').fill('Admin')
    await page2.getByPlaceholder('Password').fill('admin123')
    
  //role
  await page2.getByRole('button',{name : "Login "}).click() 

})