//handling dialog
import{test,expect} from "@playwright/test"

test("handling simple alert", async function({page}){

    //browser launch
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('[id="alertBtn"]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(3000)

    //handle the event
    page.on("dialog",async function(a){
        expect(a.type()).toEqual("alert")
        expect(a.message()).toContain("I am an alert box!")

        await page.waitForTimeout(3000)

        await a.accept
    })

    //click the simple alert button
    await page.click('[id="alertBtn"]')
    await page.waitForTimeout(3000)
    
})

test("handling confirm alert", async function({page}){

    //browser launch
    await page.goto('https://testautomationpractice.blogspot.com/')

    //event handle 
    page.on("dialog",async function(b){
        expect (b.type()).toEqual("confirm")
        expect(b.message()).toContain("press a button!")

        await page.waitForTimeout(3000)

        await b.dismiss()
    })
    //click confirm

    await page.click('[id="confirmBtn"]')
    await page.waitForTimeout(3000)

})

test("handling prompt alert", async function({page}){

    //browser launch
    await page.goto('https://testautomationpractice.blogspot.com/')

    //event handle 
    page.on("dialog",async function(c){
        expect (c.type()).toEqual("prompt")
        expect(c.message()).toContain("please enter your name:")
        expect(c.defaultValue()).toContain("Harry Potter")

        await page.waitForTimeout(3000)

        await c.accept("steffi")
    })
    //click confirm

    await page.click('[id="promptBtn"]')
    await page.waitForTimeout(3000)
})