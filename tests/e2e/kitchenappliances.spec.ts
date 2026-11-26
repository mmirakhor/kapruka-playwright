import {test,expect} from '@playwright/test';
import {HomePage} from '../../pages/HomePge';

test.describe('kapurka Electronic Page',() =>
{
    test('verify kitchen appliances tooltip on hover',async ({page}) =>{
        const homePage=new HomePage(page); 
        await homePage.goto();
        await homePage.isLoaded();
        await homePage.hoverKitchenAppliances();
        await homePage.verifykitchenAppliances();
    });
});