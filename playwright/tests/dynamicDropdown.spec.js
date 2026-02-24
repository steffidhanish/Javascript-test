//handling dynamic dropdown

import{test,expext} from "@playwright/test"

test('handling dynamic or auto-suggestion dropdown',async function({page}){

//browser launch
await page.goto('https://ticketnew.com/movies/chennai')

//click search
await page.click('(//div[text()="Search for movies, cinemas and more"])[1]')

//search "man"
await page.locator('(//div[@class="dds-relative dds-flex dds-items-center"]//input)[2]').fill("man")

//get a result and select a movie
let movielist = await page.$$('//div[contains(@class,"dds-flex dds-flex-col dds-gap[4px]")]//h5')
 
for (const element of movielist){
    let text = await element.textContent()

    if(text.trim()=== "Spider-Man: Brand New Day"){
        await element.click()
        break
    }
}

await page.waitForTimeout(3000)
})
