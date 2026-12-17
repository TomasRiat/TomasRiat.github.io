// Genera el CV en PDF (ES y EN) con Chrome headless: node scripts/cv.mjs
// Salida: public/cv/tomas-riat-cv-es.pdf y public/cv/tomas-riat-cv-en.pdf
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const fonts = pathToFileURL(path.join(root, 'node_modules/@fontsource-variable')).href;
const outDir = path.join(root, 'public/cv');
fs.mkdirSync(outDir, { recursive: true });

const contact = {
  email: 'tomasiriat@gmail.com',
  linkedin: 'linkedin.com/in/tomasriat',
  github: 'github.com/TomasRiat',
  web: 'tomasriat.github.io',
};

const data = {
  es: {
    role: 'Desarrollador Full Stack',
    location: 'Argentina · Remoto · Programando desde 2021',
    webPath: '',
    h: { profile: 'Perfil', skills: 'Habilidades técnicas', exp: 'Experiencia', products: 'Productos propios', oss: 'Código abierto', more: 'Otros proyectos', langs: 'Idiomas', edu: 'Formación' },
    edu: { org: 'Coderhouse', title: 'Carrera de Desarrollo Full Stack (cursada parcial)', when: '2021', detail: 'Desarrollo Web, JavaScript, React JS y Node JS.' },
    langs: 'Español: nativo · Inglés: intermedio',
    profile:
      'Desarrollador full stack, programando desde 2021. Trabajo de punta a punta: relevamiento con el cliente, modelo de datos, backend, frontend, deploy y mantenimiento. Construyo SaaS multi-tenant, sistemas de gestión para PyMEs, integraciones de pagos y facturación, y productos con IA aplicada (salidas estructuradas, agentes y evaluaciones de modelos). Trabajo con tipado estricto, tests donde importan y deploys reproducibles. Mi portfolio reúne 21 proyectos con casos de estudio y 20 demos interactivas.',
    skills: [
      ['Lenguajes', 'TypeScript, JavaScript, Python, SQL'],
      ['Frontend', 'React 19, Next.js 16, Astro, Tailwind CSS 4, Vite, TanStack Query'],
      ['Backend', 'Node.js, Hono, FastAPI, Prisma, SQLAlchemy, BullMQ, webhooks, REST'],
      ['Datos', 'PostgreSQL, Redis, SQLite, Firebase / Firestore'],
      ['Infra y calidad', 'Docker, GitHub Actions, Turborepo, Sentry, Vitest, Playwright, VPS + Caddy, Railway'],
      ['IA', 'APIs de LLM, salidas estructuradas, evals, agentes, MCP, n8n, Whisper'],
      ['Mobile y otros', 'Expo / React Native, Capacitor, extensiones de Chrome (MV3), apps de escritorio en Python, Odoo'],
    ],
    job: {
      title: 'Desarrollador Full Stack',
      since: '2021 – actualidad',
      org: 'Freelance, proyectos con socios y productos propios',
      note: 'Clientes de Argentina y del exterior. Por confidencialidad, los proyectos de clientes se describen por rubro.',
    },
    exp: [
      ['Hub omnicanal para mayorista de repuestos', 'En producción', 'Stock único para depósito, portal B2B y marketplaces. Monorepo Turborepo con 3 apps Next.js y un worker; colas BullMQ + Redis para integrar 2 ERPs de terceros y la API de Mercado Libre; tablets de armado con escaneo; tests end-to-end con Playwright. Más de 270 commits.'],
      ['Plataforma integral para agencia de viajes premium', 'En producción · con socios', 'CRM, ERP financiero y cotizador con PDF de marca generado en el servidor. Cobros internacionales con webhooks de Stripe y Mercado Pago y conciliación de cuotas; fechas consistentes para un equipo en 4 países; monitoreo con Sentry. Más de 280 commits.'],
      ['Plataforma de gestión para gimnasio de artes marciales', 'En desarrollo · en equipo', 'Monorepo con Next.js 16, app Vite + Capacitor, API Hono y workers BullMQ. Contabilidad por partida doble con dinero en centavos, webhooks idempotentes, permisos por actor y sede, cupos concurrentes sin locks. Trabajo por PRs con CI y Vitest.'],
      ['Sistema de gestión para concesionaria de motos', 'En producción', 'Importador de Excel de proveedores con mapeo de columnas, financiación propia en cuotas con Decimal, dashboards con Recharts y auditoría de seguridad (webhooks timing-safe, uploads acotados).'],
      ['Plataforma de cursos online (LMS)', 'En producción', 'Webhook con firma HMAC para alta, acceso y revocación; control de acceso al contenido por inscripción; emails transaccionales con React Email + Resend; deploy con Docker en VPS.'],
    ],
    more:
      'Portal inmobiliario con CRM y flyers en PDF · Plataforma de concierge con 2FA, agenda cifrada (AES-GCM) y 187 controles automatizados en Chrome headless · App de escritorio offline para gimnasio (Python, SQLite, migración desde Excel) · Automatizaciones con n8n y agentes de WhatsApp · Tienda B2B sobre Odoo 19.',
    products: [
      ['BarberAsist', 'SaaS multi-tenant para barberías · en producción', 'Aislamiento por tenant con Prisma $extends y un guard en el build, tests de aislamiento entre tenants, alta self-serve por subdominio, cobros con Mercado Pago.'],
      ['Imprentify', 'SaaS de infoproductos con IA · en producción', 'FastAPI + PostgreSQL; LLM con salida estructurada y streaming; créditos como libro contable con claves idempotentes; cola de trabajos con varios workers; 48 tests en Docker.'],
      ['PresuListo', 'Presupuestos por voz con IA · Google Play', 'Expo / React Native; backend multi-proveedor de LLM con modelo por tarea; suite de 25 evals; suscripciones con RevenueCat validadas en el servidor.'],
      ['MarketAsist', 'Agente IA para Facebook Marketplace · Chrome Web Store', 'Extensión MV3 en TypeScript con escritura de ritmo humano y protección anti-loop; backend Next.js multi-workspace.'],
      ['Pidda, GuardiaCore y almastock', 'SaaS en etapa MVP', 'Tiempo real con SSE + LISTEN/NOTIFY y migración de Firestore a PostgreSQL; multi-tenancy de tres niveles con marca blanca; importación de listas de precios y etiquetas electrónicas.'],
    ],
    oss: [
      ['prisma-tenant-guard', 'Multi-tenancy fail-closed para Prisma: una extensión que limita cada consulta a un tenant, más un guard para CI. 74 tests con PGlite.'],
      ['chained-pricing', 'Motor de precios por grafo de dependencias en TypeScript: costos encadenados, márgenes, redondeo, diffs incrementales y deshacer. 79 tests con property-based testing.'],
      ['llm-evals-lite', 'Runner de evaluaciones para tareas con LLM, independiente del proveedor: casos JSON/TS, esquemas zod, LLM como juez y CLI para CI. 101 tests.'],
    ],
  },
  en: {
    role: 'Full Stack Developer',
    location: 'Argentina · Remote · Coding since 2021',
    webPath: '/en/',
    h: { profile: 'Profile', skills: 'Technical skills', exp: 'Experience', products: 'Own products', oss: 'Open source', more: 'Other projects', langs: 'Languages', edu: 'Education' },
    edu: { org: 'Coderhouse', title: 'Full Stack Development program (partially completed)', when: '2021', detail: 'Web Development, JavaScript, React JS and Node JS.' },
    langs: 'Spanish: native · English: intermediate',
    profile:
      'Full stack developer, coding since 2021. I work end to end: requirements with the client, data model, backend, frontend, deploy and maintenance. I build multi-tenant SaaS, management systems for small and medium businesses, payment and invoicing integrations, and products with applied AI (structured outputs, agents and model evaluations). I work with strict typing, tests where they matter and reproducible deploys. My portfolio covers 21 projects with case studies and 20 interactive demos.',
    skills: [
      ['Languages', 'TypeScript, JavaScript, Python, SQL'],
      ['Frontend', 'React 19, Next.js 16, Astro, Tailwind CSS 4, Vite, TanStack Query'],
      ['Backend', 'Node.js, Hono, FastAPI, Prisma, SQLAlchemy, BullMQ, webhooks, REST'],
      ['Data', 'PostgreSQL, Redis, SQLite, Firebase / Firestore'],
      ['Infra & quality', 'Docker, GitHub Actions, Turborepo, Sentry, Vitest, Playwright, VPS + Caddy, Railway'],
      ['AI', 'LLM APIs, structured outputs, evals, agents, MCP, n8n, Whisper'],
      ['Mobile & other', 'Expo / React Native, Capacitor, Chrome extensions (MV3), Python desktop apps, Odoo'],
    ],
    job: {
      title: 'Full Stack Developer',
      since: '2021 – present',
      org: 'Freelance, partner projects and own products',
      note: 'Clients in Argentina and abroad. Client projects are described by industry for confidentiality.',
    },
    exp: [
      ['Omnichannel hub for an auto parts wholesaler', 'In production', 'Single stock for warehouse, B2B portal and marketplaces. Turborepo monorepo with 3 Next.js apps and a worker; BullMQ + Redis queues integrating 2 third-party ERPs and the Mercado Libre API; picking tablets with scanning; end-to-end tests with Playwright. 270+ commits.'],
      ['End-to-end platform for a premium travel agency', 'In production · with partners', 'CRM, financial ERP and quote builder with server-rendered branded PDFs. International payments with Stripe and Mercado Pago webhooks and installment reconciliation; consistent dates for a team across 4 countries; Sentry monitoring. 280+ commits.'],
      ['Management platform for a martial arts gym', 'In development · team project', 'Monorepo with Next.js 16, a Vite + Capacitor app, Hono API and BullMQ workers. Double-entry accounting with money in cents, idempotent webhooks, per-actor and per-branch permissions, lock-free concurrent slot booking. PR-based workflow with CI and Vitest.'],
      ['Management system for a motorcycle dealership', 'In production', 'Supplier Excel importer with column mapping, in-house installment financing with Decimal, Recharts dashboards and a security audit (timing-safe webhooks, bounded uploads).'],
      ['Online course platform (LMS)', 'In production', 'HMAC-signed webhook for enrollment, access and revocation; enrollment-based content access; transactional emails with React Email + Resend; Docker deploy on a VPS.'],
    ],
    more:
      'Real estate portal with CRM and PDF flyers · Concierge platform with 2FA, encrypted agenda (AES-GCM) and 187 automated headless Chrome checks · Offline desktop app for a gym (Python, SQLite, Excel migration) · n8n automations and WhatsApp agents · B2B storefront on Odoo 19.',
    products: [
      ['BarberAsist', 'Multi-tenant SaaS for barbershops · in production', 'Tenant isolation with Prisma $extends and a build-time guard, cross-tenant isolation tests, self-serve signup per subdomain, Mercado Pago billing.'],
      ['Imprentify', 'AI info-product SaaS · in production', 'FastAPI + PostgreSQL; LLM with structured output and streaming; credits as a ledger with idempotency keys; database job queue with multiple workers; 48 tests on Docker.'],
      ['PresuListo', 'Voice-to-quote app with AI · Google Play', 'Expo / React Native; multi-provider LLM backend with a model per task; 25-case eval suite; RevenueCat subscriptions validated server-side.'],
      ['MarketAsist', 'AI agent for Facebook Marketplace · Chrome Web Store', 'MV3 extension in TypeScript with human-paced typing and anti-loop protection; multi-workspace Next.js backend.'],
      ['Pidda, GuardiaCore & almastock', 'SaaS at MVP stage', 'Real time with SSE + Postgres LISTEN/NOTIFY and a Firestore-to-PostgreSQL migration; three-level white-label multi-tenancy; supplier price-list import and electronic shelf labels.'],
    ],
    oss: [
      ['prisma-tenant-guard', 'Fail-closed multi-tenancy for Prisma: a client extension that scopes every query to one tenant, plus a CI guard. 74 tests on PGlite.'],
      ['chained-pricing', 'Dependency-graph pricing engine in TypeScript: chained costs, margins, rounding, incremental diffs and undo. 79 tests with property-based testing.'],
      ['llm-evals-lite', 'Provider-agnostic eval runner for LLM tasks: JSON/TS cases, zod schemas, LLM judge and a CI-ready CLI. 101 tests.'],
    ],
  },
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function html(lang) {
  const d = data[lang];
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>Tomas Riat — CV</title>
<style>
@font-face { font-family: Inter; src: url('${fonts}/inter/files/inter-latin-wght-normal.woff2') format('woff2'); font-weight: 100 900; }
@font-face { font-family: Grotesk; src: url('${fonts}/space-grotesk/files/space-grotesk-latin-wght-normal.woff2') format('woff2'); font-weight: 300 700; }
@font-face { font-family: Mono; src: url('${fonts}/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2') format('woff2'); font-weight: 100 800; }
@page { size: A4; margin: 14mm 15mm 14mm 15mm; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: Inter, sans-serif; font-size: 9.3pt; line-height: 1.45; color: #1d1f24; }
a { color: inherit; text-decoration: none; }
header { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; padding-bottom: 10px; border-bottom: 2px solid #111; }
h1 { font-family: Grotesk, sans-serif; font-size: 26pt; line-height: 1; letter-spacing: -0.02em; font-weight: 700; }
.role { font-family: Grotesk, sans-serif; font-size: 12.5pt; color: #ff5b2e; font-weight: 600; margin-top: 5px; }
.contact { text-align: right; font-size: 8.6pt; line-height: 1.6; color: #3a3d45; }
.contact b { font-weight: 600; color: #111; }
h2 { font-family: Grotesk, sans-serif; font-size: 10.5pt; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 700; margin: 14px 0 6px; display: flex; align-items: center; gap: 8px; }
h2::before { content: ''; width: 10px; height: 10px; background: #ff5b2e; border-radius: 2px; }
p.lead { color: #2b2e35; }
.skills { display: grid; grid-template-columns: 105px 1fr; row-gap: 2px; column-gap: 10px; }
.skills dt { font-weight: 600; }
.skills dd { color: #2b2e35; }
.job { display: flex; justify-content: space-between; align-items: baseline; }
.job h3 { font-size: 10.5pt; font-weight: 700; }
.job span { color: #555a64; font-size: 8.8pt; }
.note { color: #555a64; font-size: 8.6pt; margin: 1px 0 6px; }
.item { margin: 0 0 6px; break-inside: avoid; }
.item .t { font-weight: 600; }
.item .tag { font-family: Mono, monospace; font-size: 7.4pt; color: #6b5cff; margin-left: 6px; text-transform: uppercase; letter-spacing: 0.02em; }
.item p { color: #2b2e35; }
.more { color: #2b2e35; }
.more b { font-weight: 600; color: #1d1f24; }
.mono { font-family: Mono, monospace; font-size: 8.6pt; font-weight: 600; }
.cols { display: grid; grid-template-columns: 1fr 1fr; column-gap: 18px; }
</style></head><body>
<header>
  <div><h1>Tomas Riat</h1><div class="role">${d.role}</div></div>
  <div class="contact">
    ${d.location}<br>
    <a href="mailto:${contact.email}"><b>${contact.email}</b></a><br>
    <a href="https://www.${contact.linkedin}">${contact.linkedin}</a> · <a href="https://${contact.github}">${contact.github}</a><br>
    <a href="https://${contact.web}${d.webPath}"><b>${contact.web}${d.webPath === '/en/' ? '/en' : ''}</b></a>
  </div>
</header>

<h2>${d.h.profile}</h2>
<p class="lead">${esc(d.profile)}</p>

<h2>${d.h.skills}</h2>
<dl class="skills">${d.skills.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>

<h2>${d.h.exp}</h2>
<div class="job"><h3>${d.job.title} · ${d.job.org}</h3><span>${d.job.since}</span></div>
<p class="note">${d.job.note}</p>
${d.exp.map(([t, tag, p]) => `<div class="item"><span class="t">${esc(t)}</span><span class="tag">${tag}</span><p>${esc(p)}</p></div>`).join('')}
<p class="more"><b>${d.h.more}:</b> ${esc(d.more)}</p>

<h2>${d.h.products}</h2>
${d.products.map(([t, tag, p]) => `<div class="item"><span class="t">${esc(t)}</span><span class="tag">${tag}</span><p>${esc(p)}</p></div>`).join('')}

<h2>${d.h.oss} · <a href="https://${contact.github}" class="mono" style="text-transform:none;letter-spacing:0">${contact.github}</a></h2>
${d.oss.map(([t, p]) => `<div class="item"><a href="https://${contact.github}/${t}" class="mono">${t}</a><p>${esc(p)}</p></div>`).join('')}

<h2>${d.h.edu}</h2>
<div class="job"><h3>${d.edu.org} · ${d.edu.title}</h3><span>${d.edu.when}</span></div>
<p class="lead">${d.edu.detail}</p>

<h2>${d.h.langs}</h2>
<p class="lead">${d.langs}</p>
</body></html>`;
}

const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
for (const lang of ['es', 'en']) {
  const tmp = path.join(outDir, `.cv-${lang}.html`);
  fs.writeFileSync(tmp, html(lang));
  const page = await browser.newPage();
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const file = path.join(outDir, `tomas-riat-cv-${lang}.pdf`);
  await page.pdf({ path: file, format: 'A4', preferCSSPageSize: true, printBackground: true });
  fs.rmSync(tmp);
  console.log('✓', path.relative(root, file));
}
await browser.close();
