import {test,expect} from '../../fixtures/auth/pagefixture';
import { CurrencyPage } from '../../pages/CurrencyPage';

test.describe('Kapruka currency dropdown',() =>
{
    test('switch from USD to INR',async ({currencyPage}) =>
    {
        await currencyPage.selectCurrency('INR');
        await currencyPage.verifyCurrency('INR');
    });
});

