import { Page,expect,Locator } from "@playwright/test";
import { BasePage_SOLID } from "./BasePage_SOLID";

export class ScrollPage extends BasePage_SOLID
{
    readonly bestsellingGifts: Locator;

    constructor(page: Page)
    {
      super(page);
      this.bestsellingGifts=page.getByText('Popular Searches Today:',{exact:true});
    }

    async goto():Promise<void>
    {
        await this.navigate('/shops/events_home.jsp');
    }

    async isLoaded(): Promise<void> {
        await expect(this.bestsellingGifts).toBeVisible();
    }

    async scrollToBestSellingGifts(): Promise<void> {
        await this.scrollToElement(this.bestsellingGifts);
        // await this.scrollDirectlyToElement(this.bestsellingGifts);
    }
}