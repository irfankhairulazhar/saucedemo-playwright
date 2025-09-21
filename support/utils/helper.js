import { expect } from '@playwright/test';
import { loginPage, logout } from '../locator/saucedeLoc';
import { credential } from '../testdata/data';

export async function swagLabsLogin(page) {
    await page.goto('/')
    await page.locator(loginPage.username).fill(credential.usernameLogin)
    await page.locator(loginPage.password).fill(credential.passwordLogin)
    await page.locator(loginPage.buttonLogin).click()
    await expect(page).toHaveURL(/inventory/)
}

export async function swagLabsLogout(page) {
    await page.locator(logout.hamburgerMenu).click()
    await page.locator(logout.logoutOption).click()
    await expect(page.locator(logout.credentialContainer)).toBeVisible()

    
}