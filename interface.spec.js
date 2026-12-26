const { test, expect } = require('@playwright/test');
const { pathToFileURL } = require('node:url');
const path = require('node:path');

test('Prueba de interfaz', async ({ page }) => {
    await page.goto(pathToFileURL(path.join(__dirname, 'index.html')).href);
    await expect(page.locator('.card')).toHaveCount(0);
    await page.getByText('Cargar datos de prueba').click();
    await expect(page.locator('.card')).toHaveCount(5);
    await page.getByRole('button', { name: 'Elemento 3' }).click();
    await expect(page.locator('#selection')).toHaveText('Seleccionado: 3');
    await page.getByText('Catalogo vacio').click();
    await expect(page.locator('.card')).toHaveCount(0);
});
