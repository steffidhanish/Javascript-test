import {test,expect} from '@playwright/test'

test('handling frames',async function({page}){

    //browser launch
    await page.goto('https://ui.vision/demo/webtest/frames/')

    //count of frames
    let framecount = await page.frames()
    console.log(framescount.length)

    //frames 1
    let frame1= await page.frame({url : 'https://ui.vision/demo/webtest/frames/frame_1.html'})
    await frame1.locator("[name='mytext1']").fill('javascript with playwright')
    await page.waitForTimeout(3000)

    //frame 2
    await page.frameLocator('[src="frame_2.html"]').locator('[name="mytext2"]').fill("java with selenium")
    await page.waitForTimeout(3000)
})

test.only('handling iframe',async function ({page}){

    //browser launch
    await page.goto('https://ui.vision/demo/webtest/frames/')

    //frame 3
    let frame3 = await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"})
    let childframe = await frame3.childFrames()
    console.log(typeof(childframe))
    console.log(childframe.length)

    //chilldframe
    await childframe[0].locator('(//div[@class="AB7Lab Id5V1"])[2]').check()
    await page.waitForTimeout(3000)

    await childframe[0].locator('(//div[@class="UHMK6b fsHoPb"])[3]').click()
    await page.waitForTimeout(3000)
}) 

//main frame=>count of frames=>frame or frame location
//frame=>childframe by passing index