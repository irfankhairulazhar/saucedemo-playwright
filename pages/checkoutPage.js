import { expect } from '@playwright/test';
import { flowCheckout } from '../support/locator/saucedeLoc';


export class checkoutProcess {
    constructor(page) {
        this.page = page
        this.checkoutLoc = flowCheckout
    }

    async verifyBadge(itemName, expectedItemName, expectedItemPrice) {
        const row = this.page.locator(this.checkoutLoc.inventoryCard).filter({ has: this.page.locator(this.checkoutLoc.iventoryTittle, { hasText: itemName }) })
        await row.locator(this.checkoutLoc.iventoryTittle).click();
        await this.page.locator(this.checkoutLoc.buttonAddtoCart).click()
        await this.page.locator(this.checkoutLoc.iconShopping).click()
        await expect(this.page.locator(this.checkoutLoc.iventoryName)).toHaveText(expectedItemName);
        await expect(this.page.locator(this.checkoutLoc.inventoryPrice)).toHaveText(expectedItemPrice);
        await this.page.locator(this.checkoutLoc.buttonRemove).click()
        await this.page.locator(this.checkoutLoc.buttonCotinueShop).click()

    }

    async orderItem (itemName, firstName, lastName, postalCode, orderSuccess) {
        const row = this.page.locator(this.checkoutLoc.inventoryCard).filter({ has: this.page.locator(this.checkoutLoc.iventoryTittle, { hasText: itemName }) })
        await row.locator(this.checkoutLoc.iventoryTittle).click()
        await this.page.locator(this.checkoutLoc.buttonAddtoCart).click()
        await this.page.locator(this.checkoutLoc.iconShopping).click()
        await this.page.locator(this.checkoutLoc.buttonCheckout).click()
        await this.page.locator(this.checkoutLoc.columnInputFirstName).fill(firstName)
        await this.page.locator(this.checkoutLoc.columnInputLastName).fill(lastName)
        await this.page.locator(this.checkoutLoc.columnInputPostalCode).fill(postalCode)
        await this.page.locator(this.checkoutLoc.buttonContinue).click()
        await this.page.locator(this.checkoutLoc.buttonFinish).click()
        await expect(this.page.locator(this.checkoutLoc.orderSuccess)).toHaveText(orderSuccess)



    }
}