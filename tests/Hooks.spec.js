import { test, expect } from '@playwright/test';

test.beforeAll(()=>{
    console.log("start")
})
test.beforeEach(()=>{

    console.log("testcase hooksQ")
})
test.afterAll(()=>{
    console.log("end")
})
test.afterEach(()=>{

    console.log("test case are completed")
})
test.describe("hooks concept",async()=>{
    test("hooks concept1", async ({page})=>{

    console.log("test cas 1")
    console.log("test cas 1")
    console.log("test cas 1")
    console.log("test cas 1")
    console.log("test cas 1")

})
test("hooks concept2", async ({page})=>{

    console.log("test cas 2")

})

test("hooks concept3", async ({page})=>{

    console.log("test cas 3")

})

test("hooks concept4", async ({page})=>{

    console.log("test cas 4")

})


})


