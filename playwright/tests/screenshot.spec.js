import {test,expect} from "@playwright/test"

test('handling normal page',async ({page})=>{

    //browser
    await page.goto('https://www.amazon.in/')
    await page.waitForTimeout(3000)
    await page.screenshot({path : 'tests/images' + '/normalPage.png'})

})
    test('handling full page',async ({page})=>{

    //browser
    await page.goto('https://www.amazon.in/')
    await page.waitForTimeout(3000)
    await page.screenshot({path : 'tests/images' + '/fullpage.jpeg',fullpage : true})
})

test('handling particular page',async ({page})=>{

    //browser
    await page.goto('https://www.amazon.in/')
    await page.waitForTimeout(3000)
    await page.locator('[id="nav-logo-sprites"]')
})

//await page.video().saveas()


import {test,expect} from "@playwright/test"

test('handling normal page',async ({page})=>{

    //browser
    await page.goto('https://www.amazon.in/')
    await page.waitForTimeout(3000)
    await page.video().saveAs('tests/images' + '/normalPage.webm')

})


import { test } from "@playwright/test";

test('handling normal page', async ({ page }) => {

  await page.goto('https://www.amazon.in/');
  await page.waitForTimeout(3000);

  const video = page.video();
  await page.close(); // Important step

  await video.saveAs('tests/videos/normalPage.webm');

});


