import {expect, test} from "playwright/test";

test('Localizando por data-test', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/v1/');
    await page.getByTestId('username').fill('Angelica');
});

test('Asserts básicos', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/v1/');
    const loginButton = await page.locator('input#login-button');
    await expect(loginButton).toHaveCSS('background-color','rgb(61, 220, 145)');
    await expect(loginButton).toHaveAttribute('value', 'Login');
    await expect(loginButton).toBeVisible();
    await expect(loginButton).not.toBeVisible();
    await expect(loginButton).not.toBeHidden();

  
});