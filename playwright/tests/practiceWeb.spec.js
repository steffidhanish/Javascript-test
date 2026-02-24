// import{test,expect} from '@playwright/test'

// test('handling datepicker',async function({page}){
//    const requiredDate = "27"
//    const requiredMonth = "December"
//    const requiredYear = "2027"
//    await page.goto('https://testautomationpractice.blogspot.com/')
//    await page.locator("#datepicker").click()

//    while(true){
//       const currentMonthYear = await page.locator(".ui-datepicker-title").textContent()   
//       if(currentMonthYear.includes(requiredMonth) && currentMonthYear.includes(requiredYear)){
//          await page.locator(".ui-datepicker-calendar tbody tr").filter({hasText: requiredDate}).click()
//          break
//       }
//       await page.locator("[title='Next']").click()
//    }
//    await expect(page.locator("#datepicker")).toHaveText()
// })

// import{test,expect} from "@playwright/test"

// test("Handling login page", async({page})=>{

//    await page.goto("https://testautomationpractice.blogspot.com/")
//    await page.fill("[id='name']" , "steffidhanish")
   
//    await page.fill("[id='email']" , "steffi123@gmail.com")
   
//    await page.fill('[id="phone"]',"2345676567")
   
//    await page.fill('[id="textarea"]','chennai')
   
//    await page.locator('[id="female"]').check()
   // await expect(page.locator('[id="female"]')).toBeChecked()
   // await page.waitForTimeout(3000)
   // let multiplechecks=[
   //    page.locator('[id="sunday"]'),
   //    page.locator('[id="wednesday"]')
   // ]

//    for (const element of multiplechecks) {
//     let check =  await element.check()
//       await page.waitForTimeout(3000)
//       await expect(element).toBeChecked()
      
//    }
//    await page.locator('[id="country"]').click()
//    await page.locator('[id="country"]').selectOption({label:"United Kingdom"})
//    await page.waitForTimeout(3000)
//    await page.locator('[id="colors"]').selectOption(["Red","Green","Yellow"])
//    await page.waitForTimeout(3000)
   

// })

// test('handling date picker',async function({page}){

   //  await page.goto("https://testautomationpractice.blogspot.com/")

   //  await page.locator('[id="datepicker"]').click()
    

   //  let targetMonth = "December"
   //  let targetYear = "2028"
   //  let targetDate = "27"

   //  await page.locator('[class="ui-icon ui-icon-circle-triangle-e"]').click()
   //  while(true){
       
   //    let currentMonthYear = await page.locator('[class="ui-datepicker-title"]').textContent()
   //    if(currentMonthYear.includes(targetMonth)&& currentMonthYear.includes(targetYear))
   //       await page.locator(".ui-datepicker-calendar tbody tr").filter({hasText: targetDate}).click()
   //    {
   //       break
   //    }
   //  }

   // let targetmonth = "December"
   // let targetdate = "27"
   // let targetyear = "2028"
   // await page.locator("//span[text()='Next']").click()
   // const currentmonthyear = await page.locator('[class="ui-datepicker-title"]').textContent()
   // while(true){
   //    if(currentmonthyear.includes(targetyear) && currentmonthyear.includes(targetmonth))
   //       await page.locator('[id="ui-datepicker-div"]').filter({hasText : targetdate})
   //    {
   //       break
   //    }
   // }
   
   // import{test,expect} from "@playwright/test"
   // test('dialogfunction of simple alert',async function({page}){

   //    await page.goto('https://testautomationpractice.blogspot.com/')
   //    await page.waitForTimeout(2000)

   //    await page.locator('//h2[text()="Alerts & Popups"]').scrollIntoViewIfNeeded()
   //    await page.locator('[id="alertBtn"]').click()
   //    page.on("dialog",async function(a){
   //        expect(a.type).toEqual('alert')
   //        expect(a.message()).toContain("I am an alert box!")

   //        await a.accept()
   //    })

   // })

   // import{test,expect} from "@playwright/test"
   // test("handling filesupload",async function({page}){

   //    await page.goto('https://testautomationpractice.blogspot.com/')
   //    await page.locator("//h2[text()='Upload Files']").scrollIntoViewIfNeeded()
   //    //single file upload
   //    await page.locator('[id="multipleFilesInput"]').setInputFiles("C:/Users/steff/Documents/javascript notes.md",
   //       "C:/Users/steff/Desktop/project playwright.txt"
   //    )
     
   // })

   // import{test,expect} from "@playwright/test"
   // test('handling datatable',async function ({page}){
   // await page.goto('https://testautomationpractice.blogspot.com/')
   // await page.locator('[id="HTML8"]').scrollIntoViewIfNeeded()
   // let table =await page.locator('[id="productTable"]')
   // //select single product
   // let selectedproduct = await table.filter({
   //    has : page.locator('tr'),
   //    hasText : "Tablet"
   // })
   // await page.locator('(//table//tbody//tr//td//input[@type="checkbox"])[3]').check()
   //  //multiple products
   //  await page.locator('(//a[@href="#"])[4]').scrollIntoViewIfNeeded()
   //  async function multipleproducts(names){
   //    await table.filter({
   //    has : page.locator('tr'),
   //    hasText : names
   // })
   //  }
   //  multipleproducts('Smartphone'),
   //  multipleproducts('Smartwatch')
   // multipleproducts("Soundbar")

   // //print all products
   // await page.locator('[id="pagination"]').scrollIntoViewIfNeeded()
   // let printallproducts = await page.$$('//table[@id="productTable"]//tbody//tr//td')
   // for (const element of printallproducts) {
   //    let pt =await element.textContent()
   //    console.log(await pt.trim())
   // }
   // })

// import{test,expect} from '@playwright/test'
// test('handling mouse action' , async function ({page}) {
//    await page.goto("https://testautomationpractice.blogspot.com/#")
//    await page.locator('[class="dropbtn"]').hover()
//    await page.locator('//a[text()="Laptops"]').click()

//    //scroll
//    await page.locator('//h2[text()="Double Click"]').scrollIntoViewIfNeeded()
    
//    //double click
//    await page.locator('[ondblclick="myFunction1()"]').dblclick()
//    await page.waitForTimeout(2000)

//    //drag and drop
//    let source = await page.locator('[id="draggable"]')
//   let target = await page.locator('[id="droppable"]')
// //   await source.dragTo(target)
//   //another approach
//   await source.hover()
//   await page.mouse.down()
//   await target.hover()
//   await page.mouse.up()
  
// })

// import{test,expect} from '@playwright/test'
// test('handling keyboard action',async function({page}){
//    await page.goto("https://gotranscript.com/text-compare")
//    await page.locator('[name="text1"]').fill('javascript with playwright')
//    await page.keyboard.press('Control+A')
//    await page.keyboard.press('Control+c')
//    await page.keyboard.down('Tab')
//    await page.keyboard.up('Tab')
//    await page.keyboard.press('Control+v')
//     //compare
//     for(let i=0;i<5;i++){
//      await page.keyboard.press('Tab')
//     }

//   await page.keyboard.press('Enter')
// })

// import{test,expect} from '@playwright/test'
// test('handling iframes',async function({page}){
//    await page.goto('https://ui.vision/demo/webtest/frames/')
//    let newframe=  await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
//    await newframe.locator('[name="mytext1"]').fill("Javascript with playwright")
//    await page.frameLocator('[src="frame_2.html"]').locator('[name="mytext2"]').fill('Javascript with selenium')
//    await page.frameLocator('[src="frame_4.html"]').locator('[name="mytext4"]').fill('SteffiDhanish')
//    await page.frameLocator('[src="frame_3.html"]').locator('[name="mytext3"]').fill('playwright is good')
//    let frame3 = await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"})
//    let childframe1 = await frame3.childFrames()
//    console.log(childframe1.length)
//    await childframe1[0].locator('(//div[@class="AB7Lab Id5V1"])[2]').check()
//    await childframe1[0].locator('(//div[@class="uHMk6b fsHoPb"])[2]').check()
   
   
// })



