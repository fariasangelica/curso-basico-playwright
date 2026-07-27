// https://the-internet.herokuapp.com/
import { expect, test } from '@playwright/test';
// https://www.saucedemo.com/v1/


// 1 - Login com sucesso
// Usar usuário standard_user
// - Verificar URL página
// - Verificar pelo menos 1 item da página final (visible)
test('Desafio 1', async({ page }) => {
    await page.goto('https://www.saucedemo.com/v1/');
    await page.locator('[data-teste="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('input#login-button').click();

    await expect(page).toHaveURL('https://www.saucedemo.com/v1/inventory.html');
    const productsLabel = page.locator('dev.product_label');
    await expect(productsLabel).toHaveText('Products');


})



// 2 - Login com usuário locked
// Usar usuário locked_out_user
// - Verificar mensagem de erro
test('Desafio 2', async({ page }) => {
    await page.goto('https://www.saucedemo.com/v1/');
    await page.locator('[data-teste="username"]').fill('locked_out_user');
    await page.locator('[data-teste="username"]').fill('secret_sauce');
    await page.locator('input#login-button').click();

    const errorLabel = page.locator('[data-test="error"]');
    await expect(errorLabel).toHaveText('Sorry, this user has been locked out.');
    await expect(errorLabel).toBeVisible();

})



// 3 - Login senha errada
// - Verificar mensagem de erro 
test('Desafio 3', async({ page }) => {
    await page.goto('https://www.saucedemo.com/v1/');
    await page.locator('[data-teste="username"]').fill('locked_out_user');
    await page.locator('[data-teste="username"]').fill('asdf');
    await page.locator('input#login-button').click();

    const errorLabel = page.locator('[data-test="error"]');
    await expect(errorLabel).toHaveText('Epic sadface: Username and password do not match any user in this service');
    await expect(errorLabel).toBeVisible();

})
