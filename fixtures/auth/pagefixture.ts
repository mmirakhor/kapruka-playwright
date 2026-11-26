import {test as base} from '@playwright/test';
import { CurrencyPage } from '../../pages/CurrencyPage';
export {expect} from '@playwright/test';

type PageFixtures ={
    currencyPage: CurrencyPage;
}

export const test = base.extend<PageFixtures>({
    currencyPage:async ({page},use) =>{
    const currencyPage = new CurrencyPage(page);
    await currencyPage.goto();
    await use(currencyPage);

},


});
