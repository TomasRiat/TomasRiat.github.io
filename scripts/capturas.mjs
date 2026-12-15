// Capturas de demos con Chrome headless.
// Uso: node scripts/capturas.mjs <ruta-o-url> <nombre-salida> [--mobile-only|--desktop-only] [--wait=ms] [--full]
// Guarda en src/assets/shots/<nombre>-desktop.png y <nombre>-mobile.png
// e imprime los errores de consola y de página encontrados.
import { chromium } from 'playwright-core';
import { pathToFileURL } from 'node:url';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';

const [, , target, name, ...flags] = process.argv;
if (!target || !name) {
  console.error('Uso: node scripts/capturas.mjs <ruta-o-url> <nombre> [--mobile-only|--desktop-only] [--wait=ms] [--full]');
  process.exit(1);
}
const [file, query = ''] = target.split('?');
const url = /^https?:|^file:/.test(target) ? target : pathToFileURL(path.resolve(file)).href + (query ? '?' + query : '');
const wait = Number(flags.find((f) => f.startsWith('--wait='))?.split('=')[1] ?? 1200);
const full = flags.includes('--full');
const outDir = path.resolve('src/assets/shots');
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

const CHROME =
  process.env.CHROME_PATH ??
  ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe'].find(existsSync);

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const vps = [
  { id: 'desktop', viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 },
  { id: 'mobile', viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
].filter((v) => !(flags.includes('--mobile-only') && v.id === 'desktop') && !(flags.includes('--desktop-only') && v.id === 'mobile'));

let errors = 0;
for (const v of vps) {
  const ctx = await browser.newContext(v);
  const page = await ctx.newPage();
  page.on('console', (m) => m.type() === 'error' && (errors++, console.log(`[${v.id}] console.error:`, m.text())));
  page.on('pageerror', (e) => (errors++, console.log(`[${v.id}] pageerror:`, e.message)));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(wait);
  const file = path.join(outDir, `${name}-${v.id}.png`);
  await page.screenshot({ path: file, fullPage: full });
  console.log('OK', file);
  await ctx.close();
}
await browser.close();
console.log(errors ? `⚠ ${errors} errores` : '✓ sin errores de consola');
