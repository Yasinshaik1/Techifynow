

exports.loginpage= class loginpage{
    constructor(page){
        this.page = page
       // this.loginlink = "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
        this.logo = page.locator('//img[@alt="company-branding"]')
        this.usernamelogin = page.locator('//input[@name="username"]')
        this.passwordlogin = page.locator('input[type="password"]')
        this.loginbutton= page.locator(`//button[@type="submit"]`)
        this.logininvalidcredentialmessage = page.locator(`//p[text()="Invalid credentials"]`)
    }

    async launchtheapplication(){
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    }

    async loginwithvalidcredentials(username,password){
        
        await this.usernamelogin.fill(username)
        await this.passwordlogin.fill(password)
        await this.loginbutton.click()
    } 
    async verifylogincredentials(){
        await this.logininvalidcredentialmessage.toBeVisible()

    }
    async loginpage(){
         await expect (this.page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
         
    }
    


}