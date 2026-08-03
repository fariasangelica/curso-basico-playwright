// https://the-internet.herokuapp.com/
import  { expect, test } from '@playwright/test';

test('Ações básicas 1', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/forgot_password'); // função goto = navega até a página
    const emailInput = page.locator('input#email');
    await emailInput.fill('startqa@hotmail.com'); // função fill = preenche o campo
    await emailInput.fill(''); // limpa o campo
    await emailInput.pressSequentially('123456'); // função pressSequentially = preenche o campo como se fosse um teclado
    await expect(emailInput).toHaveValue('123456'); // função toHaveValue = verifica se o campo tem o valor esperado

    // page.click
    await page.goto('https://the-internet.herokuapp.com/');
    const checkboxesLink = page.locator('a[href="/checkboxes"]');
    await checkboxesLink.click(); // função click = clica no elemento

    // checkboxes
    const checkbox1 = page.locator('input[type="checkbox"]').nth(0); // função nth = seleciona o elemento pelo índice
    await checkbox1.check(); // função check = marca o checkbox
    const checkbox2 = page.locator('input[type="checkbox"]').nth(1); // função nth = seleciona o elemento pelo índice
    await checkbox2.uncheck(); // função uncheck = desmarca o checkbox

    await expect(checkbox2).not.toBeChecked(); // função not.toBeChecked = verifica se o checkbox está desmarcado
    
});

test.only('Ações básicas 2', async ({ page }) => {
    // dropdowns
    await page.goto('https://the-internet.herokuapp.com/dropdown');
    const dropdown = page.locator('select#dropdown');
    await dropdown.selectOption('1'); // função selectOption = seleciona a opção do dropdown pelo valor
    await expect(dropdown).toHaveValue('1'); // função toHaveValue = verifica se o dropdown tem o valor esperado
    await dropdown.selectOption({ label: 'Option 2'}); // função selectOption = seleciona a opção do dropdown pelo valor
    await expect(dropdown).toHaveValue('2');

    // hover
   await page.goto('https://the-internet.herokuapp.com/hovers');
   const img1 = page.locator('div.figure').nth(0);
   const img2 = page.locator('div.figure').nth(1);
   const img3 = page.locator('div.figure').nth(2);

   //para localizar o que está embaixo da imagem
   const imgInfo1 = img1.locator('.figcaption');
   const imgInfo2 = img2.locator('.figcaption');
   const imgInfo3 = img3.locator('.figcaption');

    await page.pause(); // pausa no inspector / npx playwright test —debug
    await img1.hover(); // função hover = passa o mouse sobre o elemento

    await expect(imgInfo1).toBeVisible(); // função toBeVisible = verifica se o elemento está visível
    await expect(imgInfo2).not.toBeVisible();
    await expect(imgInfo3).not.toBeVisible();

    await img2.hover(); // hover no img2 para tornar imgInfo2 visível

    await expect(imgInfo1).not.toBeVisible(); // função toBeVisible = verifica se o elemento está visível
    await expect(imgInfo2).toBeVisible();
    await expect(imgInfo3).not.toBeVisible()

    await imgInfo2.getByRole('link').click();  // função getByRole = localiza o elemento pelo papel (role) e clica nele
    //await imgInfo2.locator('a') 

    await expect(page).toHaveURL('https://the-internet.herokuapp.com/users/2'); // função toHaveURL = verifica se a URL é a esperada

});

  

