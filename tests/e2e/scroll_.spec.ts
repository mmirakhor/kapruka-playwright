import {test,expect,Page,Locator} from '@playwright/test';
import { ScrollPage } from '../../pages/ScrollPage';
test.describe('Kapurka Scroll to event screen',() =>
{
    test('scroll to popular search today',async({page}) =>
    {
        const scrollPage=new ScrollPage(page);
        await scrollPage.goto();
        await scrollPage.scrollToBestSellingGifts;
        await page.screenshot({path:'dist/afterscroll.png'});
        await page.screenshot({path:'dist/01-full-page.png',fullPage:true});



    });
});