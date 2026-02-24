//handling table data

import{test,expect} from '@playwright/test'

test('handling table data',async function({page}){

    //browser launch
    await page.goto('https://testautomationpractice.blogspot.com/')

    //pagination table colums and rows
    let tablecolumns = await page.$$('//table[id="productTable"]//thread//tr//th')
    console.log("Table colums :",await tablecolumns.length)

    let tablerows =await page.locator('//table[id="productTable"]//tbody//tr')
    console.log("Table Rows :" ,await tablerows.count())

    //1 select a product

    let selectedproduct = tablerows.filter({    //tablerow+td
        has : page.locator('td'),
        hasText : "Tablet"
    })

    await selectedproduct.locator('input').click()  //tablerow+td+input
    await page.waitForTimeout(3000)

    //2 select multiple product

    async function multipleproducts(ProdName){
        let selectedproduct = tablerows.filter({    //table+row
            has : page.locator('td'),
            hasText : ProdName
        })

        await selectedproduct.locator('input').click()
    }
     await multipleproducts('Smartphones')
      await multipleproducts('Wireless Earbuds')
      await page.waitForTimeout(3000)

    //3 print the products
    //approach-1


    for(let i =0 ; i< await tablerows.count() ; i++){    //i=0;i<5;i++
        let prodtext = await tablerows.nth(i).locator('td')
        console.log(await prodtext.allInnerTexts())

    for(let j=0;j<await prodtext.count();j++){          //columnwise

        let text = await prodtext.nth(j).innerText()
        console.log(await text.trim())
    }

    }

    //4 print all pages
    let prodpages = await page.locator('[id="pagination"] > li > a')
    console.log(prodpages)
    console.log("Product Pages :",await prodpages.count())


    for(let k=0 ; k > await prodpages.count() ; k++){
        if(k>0){
            await prodpages.nth(k).click()
        }

    //approach-2
    let products = await page.$$('//table[id="productTable"]//tbody//tr//td')

    for (const element of products) {
        let text = await element.textContent()
        console.log(await text.trim()) 
    }
    }

})