// Ejecutar: node tests/smoke.cjs (requiere Playwright y Chromium instalados).
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

(async () => {
  const browser = await chromium.launch({
    ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
    headless: true,
    args: ['--no-sandbox']
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(pathToFileURL(path.resolve(__dirname, '../index.html')).href);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator('main section').count(), 6);
  assert.equal(await page.locator('[data-project]').count(), 3);
  assert.equal(await page.locator('.tech-card').count(), 9);
  // Todos los vínculos de sección tienen un destino real.
  assert.equal(await page.locator('a[href^="#"]').evaluateAll(links =>
    links.filter(link => !document.querySelector(link.getAttribute('href'))).length), 0);

  // Fichas de proyectos, retorno al listado y cierre por teclado.
  await page.locator('[data-project="tecno"]').click();
  await page.waitForSelector('dialog[open]');
  assert.equal(await page.locator('#dialog-title').textContent(), 'TecnoCenter');
  await page.getByRole('button', { name: 'Volver a proyectos' }).click();
  await page.locator('.dialog-projects button').nth(1).click();
  assert.equal(await page.locator('#dialog-title').textContent(), 'Task Planner');
  assert.equal(await page.getByRole('link', { name: 'Ver repositorio' }).count(), 1);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('dialog[open]').count(), 0);

  // CV no configurado: no intenta descargar un archivo inexistente.
  await page.locator('[data-cv]').first().click();
  assert.match(await page.locator('#dialog-content').textContent(), /pendiente/);
  await page.locator('#dialog-close').click();

  // Formulario: cuenta caracteres, prepara un borrador y no finge enviarlo.
  await page.locator('#name').fill('Ana');
  await page.locator('#email').fill('ana@example.com');
  await page.locator('#message').fill('Hola desde la prueba.');
  assert.equal(await page.locator('#message-count').textContent(), '21 / 500');
  await page.locator('#contact-submit').click();
  assert.match(await page.locator('#dialog-content').textContent(), /no se ha enviado/);
  assert.match(await page.locator('.draft-message').textContent(), /Hola desde la prueba/);
  await page.locator('#dialog-close').click();

  if (process.env.PREVIEW_DIR) {
    await page.reload();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(process.env.PREVIEW_DIR, 'desktop.png'), fullPage: true });
  }

  // Comprobación de desbordamiento en tamaños habituales.
  for (const width of [1440, 1200, 1024, 800, 700, 430, 390, 360, 320]) {
    await page.setViewportSize({ width, height: 850 });
    await page.waitForTimeout(80);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(overflow, false, 'Desbordamiento horizontal a ' + width + 'px');
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  assert.equal(await page.locator('#menu-toggle').isVisible(), true);
  await page.locator('#menu-toggle').click();
  assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'), 'true');
  await page.locator('nav a[href="#proyectos"]').click();
  assert.equal(await page.locator('#menu-toggle').getAttribute('aria-expanded'), 'false');
  await page.locator('[data-project="parking"]').click();
  assert.equal(await page.locator('#dialog-title').textContent(), 'Parqueadero');
  await page.locator('#dialog-close').click();
  if (process.env.PREVIEW_DIR) {
    await page.reload();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(process.env.PREVIEW_DIR, 'mobile.png'), fullPage: true });
  }

  assert.deepEqual(errors, []);
  console.log('OK: 6 secciones, fichas, CV pendiente, validación y borrador, menú móvil, 9 anchuras y sin errores JS.');
  await browser.close();
})().catch(error => {
  console.error(error);
  process.exit(1);
});
