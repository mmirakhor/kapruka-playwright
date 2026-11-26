import { expect, Locator, Page } from '@playwright/test';
import { BasePage_SOLID } from './BasePage_SOLID';

export  class HomePage extends BasePage_SOLID
{
    readonly kitchenAppliances: Locator;

    constructor(page: Page)
    {
        super(page);

        this.kitchenAppliances =page.getByRole('link', {name: /Kitchen Appliances/});
    }

    async goto(): Promise<void>
    {
        await this.navigate('https://www.kapruka.com/srilanka_online_search.jsp?d=Kitchen%20Items&subcat=Kitchen%20Appliances#');
    }

    async isLoaded(): Promise<void>
    {
        await expect(this.kitchenAppliances).toBeVisible();
    }

    async hoverKitchenAppliances(): Promise<void>
    {
        await this.kitchenAppliances.hover();
    }

    async getkitchenAppliancestip():Promise<string | null>
    {
        return await this.kitchenAppliances.getAttribute('title');
    }

    async verifykitchenAppliances():Promise<void>
    {
       await expect (this.kitchenAppliances).toHaveAttribute('title','Shop For Kitchen Appliances b(68)b')
    }
}