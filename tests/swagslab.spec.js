import { test, expect } from '@playwright/test';
test.describe("testsuite1",async()=>{


test('verify Swaglab login with valid credentials',{tag: ["@smoke", "@yasin"]}, async ({ page }) => {
    //test.fail();
    //test.slow();
    await page. goto("https://www.saucedemo.com/v1/")

    await page.locator("//input[@placeholder='Username']").fill("standard_user")

    await page.locator("//input[@placeholder='Password']").fill("secret_sauce")

    await page.locator("//input[@type='submit']").click()

    await expect(page).toHaveURL("https://www.saucedemo.com/v1/inventory.html")

})

test('verify Swaglab login with valid usename & invalid password credentials', async ({ page }) => {
    await page. goto("https://www.saucedemo.com/v1/")

    await page.locator("//input[@placeholder='Username']").fill("standard_user")

    await page.locator("//input[@placeholder='Password']").fill("yasin")

    await page.locator("//input[@type='submit']").click()

    await expect (page.locator("//h3[@data-test='error']")).toBeVisible()

})
})