// Genera public/og.png (1200x630) para compartir en redes.
import { chromium } from 'playwright-core';
const html = `<!doctype html><html><head><style>
body{margin:0;width:1200px;height:630px;background:#0a0b0d;color:#eceef2;font-family:'Segoe UI',system-ui,sans-serif;overflow:hidden;position:relative}
.g{position:absolute;inset:0;background-image:linear-gradient(to right,#23272f 1px,transparent 1px),linear-gradient(#23272f 1px,transparent 1px);background-size:60px 60px;opacity:.5}
.b1{position:absolute;width:620px;height:620px;border-radius:50%;background:#ff5b2e;filter:blur(120px);opacity:.35;top:-260px;left:-160px}
.b2{position:absolute;width:520px;height:520px;border-radius:50%;background:#8f8cff;filter:blur(120px);opacity:.3;bottom:-260px;right:-120px}
.c{position:absolute;inset:80px}
.e{font-family:Consolas,monospace;letter-spacing:.18em;font-size:20px;color:#8b93a1;text-transform:uppercase;display:flex;align-items:center;gap:14px}
.d{width:12px;height:12px;border-radius:50%;background:#7cf2c8}
h1{font-size:104px;line-height:.95;margin:34px 0 0;letter-spacing:-.04em;font-weight:700}
h1 span{color:#ff5b2e}
p{font-size:30px;color:#b6bcc7;margin-top:30px}
.l{position:absolute;bottom:0;left:0;display:flex;gap:12px}
.l i{font-style:normal;font-family:Consolas,monospace;font-size:18px;border:1px solid #2c313a;border-radius:99px;padding:8px 16px;color:#cfd3da}
.tr{position:absolute;top:0;right:0;width:76px;height:76px;border-radius:18px;background:#ff5b2e;color:#0a0b0d;font:700 30px Consolas,monospace;display:grid;place-items:center}
</style></head><body><div class="g"></div><div class="b1"></div><div class="b2"></div>
<div class="c"><div class="tr">TR</div><div class="e"><span class="d"></span>Full Stack Developer · Portfolio</div>
<h1>Tomás Riat<span>.</span></h1><p>SaaS · Plataformas multi-tenant · IA aplicada · Mobile</p>
<div class="l"><i>TypeScript</i><i>React</i><i>Next.js</i><i>Node</i><i>PostgreSQL</i><i>Python</i></div></div></body></html>`;
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html);
await p.screenshot({ path: 'public/og.png' });
await b.close();
console.log('public/og.png');
