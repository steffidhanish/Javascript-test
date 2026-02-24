//tags amd annotation

import{test,expect} from '@playwright/test'

test("test 1 @smoke",async ()=>{
    console.log("SMOKE")
})

test.skip("test 2 @sanity", async ()=>{
    console.log("SANITY")
})

test.fixme("test 3 @reg" ,async ()=>{
    console.log("REG")
})

test.fail("test 4 @smoke@sanity",async ()=>{
    console.log("SMOKE WITH SANITY")
})

test.slow("test 5 @smoke@reg", async ()=>{
    console.log("SMOKE WIITH REG")
})

test("test 6 @sanity@reg" , async ()=>{
    test.setTimeout(12* 10000)
    console.log("SANITY WITH REG")
})

test("test 7",{tag : "smoke"}, async({browserName})=>{

    if(browserName == "chromium"){
        test.skip()
    }
    console.log("SAMPLE")
})