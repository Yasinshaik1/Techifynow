import { test, expect } from '@playwright/test';
test.describe("testsuit", async() =>{
    test.skip("verify login with valid credentials", async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.locator("input[name='username']").fill("Admin")

    await page.locator("//input[@placeholder='Password']").fill("admin123")

    await page.locator("//button[contains(.,'Login')]").click()

    await expect (page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")

})

test("verify login with valid username & invalid password credentials", async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.locator("input[name='username']").fill("Admin")

    await page.locator("//input[@placeholder='Password']").fill("admin12")

    await page.locator("//button[contains(.,'Login')]").click()

    await expect (page.locator("(//p[contains(@class,'oxd-text oxd-text--p')])[1]")).toBeVisible()

})

test("verify login with invalid username & valid password credentials", async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@placeholder='Username']").fill("amin")
    await page.locator("//input[@placeholder='Password']").fill("asmin123")
    await page.locator("button.oxd-button.oxd-button--medium").click()
    await expect(page.locator("//p[text()='Invalid credentials']")).toBeVisible()


})


})


