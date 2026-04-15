import { test, expect } from '@playwright/test';

test('Validar que el bot recibe mensajes', async ({ page }) => {
  // 1. Ir a la URL
  await page.goto('https://demo.playwright.dev/todomvc');

  // 2. Escribir algo (Simulando un mensaje al bot)
  const input = page.locator('.new-todo');
  await input.fill('Hola Bot, ¿cómo estás?');
  await input.press('Enter');

  // 3. Validar que el mensaje se envió (aparece en la lista)
  await expect(page.locator('.todo-list')).toContainText('Hola Bot');
});