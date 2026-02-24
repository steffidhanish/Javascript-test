import{test,expect} from '@playwright/test'

test('handling assertions',async function({page}){

  //browser launch
  await page.goto('https://www.makemytrip.com/')
  await page.click('[alt="minimize"]')
  //assertions
  await expect (page.locator('[class="headerIconWrapper"]')).toBeVisible()
  await expect.soft(page.locator('[class="headerIconWrapper"]')).toBeVisible()
  await expect(page.locator('[class="headerIconWrapper"]')).toBeVisible()
})