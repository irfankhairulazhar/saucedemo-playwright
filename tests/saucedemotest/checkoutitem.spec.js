import { test } from '@playwright/test';
import { swagLabsLogin, swagLabsLogout } from '../../support/utils/helper';
import { checkoutProcess } from '../../pages/checkoutPage';
import { verifyItem, orders } from '../../support/testdata/data';

test.describe('Checkout (parallel in-file)', () => {
  test.describe.configure({ mode: 'parallel' })


for (const item of verifyItem) {
test(`checkout: ${item.itemName} (${item.itemPrice}`, async ({page})=> {
    const checkoutPages = new checkoutProcess (page)
    await swagLabsLogin(page)
    await checkoutPages.verifyBadge(item.itemName, item.itemName, item.itemPrice)
    await checkoutPages.orderItem(item.itemName, orders.firstName, orders.lastName, orders.postalCode, orders.textSuccessOdrer)
    await swagLabsLogout(page)
    
        })
    }
})