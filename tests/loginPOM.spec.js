import { test, expect } from '@playwright/test';
import { loginpage } from '../pageobjectmodel/login_po.JS';
import {logindata} from '../testDATA/login.json'

let page
let login
test.beforeEach(async ({browser}) =>{

    page = browser.newPage()
    login = new loginpage(page)
    await login.launchtheapplication()

})

test('verify login with valid credentials', async ({})=>{

    await login.loginwithvalidcredentials(logindata.username,logindata.password)
    await login.loginpage()
})