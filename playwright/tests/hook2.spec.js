import{test,expect} from '@playwright/test'

let page

test.beforeEach(async({browser})=>{
    let context = await browser.newContext()  //Incognito Window
    page = await context.newPage()  //Tab


    //Browser launch
    await page.goto('https://www.demoblaze.com/')

    //click on login linktext
    await page.locator('[id="login2"]').click()

    await page.locator('[id="loginusername"]').fill('steffidhan')
    await page.locator('[id="loginpassword"]').fill('steffidhan')
    await page.locator('//button[text()="Log in"]').click()

    //custome wait
    await page.waitForTimeout(3000)
})


test.afterEach(async()=>{ 
    page.close()
})



test("print the products", async()=>{    
    //scenario1
    let productlist = await page.$$('[class="hrefch"]')

    for (const element of productlist) {

        let ltext = await element.innerText()
        console.log(ltext)
    }
        
})

test("Add to Cart",async()=>{

     //scenario2
    let products = await page.$$('[class="hrefch"]')

    for (const element of products) {
       let text = await element.innerText()

       if(text == 'Sony xperia z5'){
        await element.click()
            break
        }
        
    }

    await page.waitForURL('https://www.demoblaze.com/prod.html?idp_=6')
    page.once('dialog',async a=>{
        expect(a.message()).toContain('Product added.')
        await a.accept()
    })
       await page.click('//a[text()="Add to cart"]')


})


test("Place the order",async()=>{
    //scenario 3
    await page.locator('[id="cartur"]') .click()
    await page.waitForLoadState('load')

    //verify product added or not
    let prod = await page.locator('//thead//tr//th[text()="Title"]//ancestor::thead//following-sibling::tbody//tr//td[2]')

    for(let i=0;i<prod.count();i++){
        let text =await prod.nth(i).textContent()

        if(text == "Sony xperia z5"){
            return true
        }
        return false
    }

    await page.click('//button[text()="Place Order"]')

    //placeorder
    await page.fill('[id="name"]','steffi')
    await page.fill('[id="country"]',"India")
    await page.fill('[id="city"]',"Chennai")
    await page.fill('[id="card"]',7863456789)
    await page.fill('[id="month"]',"07")
    await page.fill('[id="year]',"2028")

    await page.click('//button[text()="Purchase"]')
})