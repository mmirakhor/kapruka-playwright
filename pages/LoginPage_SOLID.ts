import {Page, Locator, expect} from '@playwright/test';
import { config } from '../config/environment';
import { BasePage_SOLID } from './BasePage_SOLID';

export class LoginPage_SOLID extends BasePage_SOLID{
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
constructor (page: Page)
{
    super(page);
    this.emailInput = page.locator('input[name="email"]'); 
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('input[type="submit"]');
}
async goto(): Promise<void>{
    
    await this.navigate(`${config.baseUrl}${config.loginPath}`);
    //await this.navigate('https://www.kapruka.com/shops/customerAccounts/accountLogin.jsp');
}
async isLoaded(): Promise<void> {
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
}
async login(email:string, password: string): Promise<void>{
    await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
}
async verifyLoginSuccess(): Promise<void>{
    const currentUrl = this.page.url();
    if (currentUrl.includes('error'))
    {
        throw new Error("Login failed");
    }
    await expect(this.page).not.toHaveURL(/accountLogin/);
}
}

