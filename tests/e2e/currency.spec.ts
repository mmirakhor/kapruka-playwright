import {test,expect,} from '@playwright/test';
import { CurrencyPage } from '../../pages/CurrencyPage';

test.describe('Kapurka Currency DropDown',() =>
{
    
    test('switch from USD TO INR',async ({page}) =>
    {
        const currencyPage=new CurrencyPage(page);
        await currencyPage.goto();
        await currencyPage.isLoaded();
        await currencyPage.selectCurrency('INR');
        await currencyPage.verifyCurrency('INR');
    });
    
});