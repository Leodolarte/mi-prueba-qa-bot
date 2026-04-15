import { test, expect } from '@playwright/test';

test('Prueba de busqueda en Google', async ({ page }) => {
  // Va a Google
  await page.goto('https://www.google.com');

  // Encuentra el buscador y escribe "Playwright"
  // Nota: En Google el área de texto suele tener el nombre 'q'
  await page.locator('textarea[name="q"]').fill('Playwright TypeScript');

  // Presiona Enter
  await page.keyboard.press('Enter');

  // Verifica que los resultados cargaron revisando que el título cambió
  await expect(page).toHaveURL(/search/);
});
