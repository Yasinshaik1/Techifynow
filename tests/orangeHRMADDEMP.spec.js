import { test, expect } from '@playwright/test';

// objects
//  const orangehrm = {
//     firstadmin : "raju",
//     secoundadmin : "farook",
//     thirdadmin : "mansoor"
// }


test('verify login with valid credentials', {tag: "@smoke"}, async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.locator("input[name='username']").fill("Admin")

    await page.locator("//input[@placeholder='Password']").fill("admin123")

    await page.locator("//button[contains(.,'Login')]").click()

    await expect (page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")

    await page.locator("//span[text()='Admin']").click()
    await page.locator("(//i[@class='oxd-icon bi-chevron-down'])[2]").click()
    await page.locator("//a[normalize-space(text())='Job Titles']").click()
     await page.locator("//button[contains(.,'Add')]").click()
    // await page.locator("(//label[normalize-space(text())='Job Title']/following::input)[1]").click()
     await page.locator("(//label[normalize-space(text())='Job Title']/following::input)[1]").fill("ravi")
     await page.locator("//button[@type='submit']").click()




})



