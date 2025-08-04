import { test, expect } from '@playwright/test';


test('verify login with valid credentials', {tag: "@smoke"}, async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.locator("input[name='username']").fill("Admin")

    await page.locator("//input[@placeholder='Password']").fill("admin123")

    await page.locator("//button[contains(.,'Login')]").click()
    // await page.locator(("//a[@class='oxd-main-menu-item'])[3]")).click()
    // await expect(page.locator('input[placeholder="yyyy-dd-mm"]')).fill("1998-02-22")

    //reload
    await page.waitForTimeout(5000)
   // await page.reload();
    await page.keyboard.press("F5")


})