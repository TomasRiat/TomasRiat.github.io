// Revisión visual del portfolio con Chrome headless: node scripts/revisar.mjs <carpeta-salida> [base]
import { chromium } from 'playwright-core';
const out = process.argv[2] ?? '.';
const base = process.argv[3] ?? 'http://localhost:3110';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
let errs = 0;
const watch = (p, tag) => {
  p.on('console', (m) => m.type() === 'error' && (errs++, console.log(tag, 'console:', m.text())));
  p.on('pageerror', (e) => (errs++, console.log(tag, 'pageerror:', e.message)));
  p.on('response', (r) => r.status() >= 400 && console.log(tag, r.status(), r.url()));
};
async function scrollAll(p) {
  await p.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
  });
}
for (const [id, vp] of [['desk', { width: 1440, height: 900 }], ['mob', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  const p = await ctx.newPage(); watch(p, id);
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${out}/${id}-hero.png` });
  await scrollAll(p);
  await p.screenshot({ path: `${out}/${id}-full.png`, fullPage: true });
  if (id === 'desk') {
    await p.locator('#proyectos').scrollIntoViewIfNeeded();
    await p.waitForTimeout(800);
    await p.locator('#proyectos').getByRole('tab', { name: /^IA/ }).click();
    await p.waitForTimeout(800);
    await p.screenshot({ path: `${out}/${id}-filtro.png` });
    await p.locator('#proyectos').getByRole('tab', { name: /^Todos/ }).click();
    await p.waitForTimeout(600);
    await p.getByRole('button', { name: /Abrir demo/ }).first().click();
    await p.waitForTimeout(2500);
    await p.screenshot({ path: `${out}/${id}-modal.png` });
    await p.keyboard.press('Escape');
    await p.goto(base + '/proyectos/carniceria-precios/', { waitUntil: 'networkidle' });
    await scrollAll(p);
    await p.screenshot({ path: `${out}/${id}-caso.png`, fullPage: true });
    await p.goto(base + '/en/projects/hub-mayorista/', { waitUntil: 'networkidle' });
    await scrollAll(p);
    await p.screenshot({ path: `${out}/${id}-caso-en.png`, fullPage: true });
  }
  await ctx.close();
}
await browser.close();
console.log('errores:', errs);
