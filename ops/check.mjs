// Sanity checks run after build. Exits non-zero on problems.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const fail = [];

const profs = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/professions.json'), 'utf8'));
const req = ['slug', 'name', 'plural', 'keyword', 'title', 'description', 'intro', 'items', 'tips', 'faq', 'payment_terms'];
const seen = new Set();
for (const p of profs) {
  for (const k of req) if (!(k in p)) fail.push(`profession ${p.slug}: missing ${k}`);
  if (seen.has(p.slug)) fail.push(`duplicate slug ${p.slug}`);
  seen.add(p.slug);
  if (!/^[a-z0-9-]+$/.test(p.slug)) fail.push(`bad slug ${p.slug}`);
  if (!fs.existsSync(path.join(ROOT, 'docs/invoice-template', p.slug, 'index.html'))) fail.push(`not built: ${p.slug}`);
}

const gdir = path.join(ROOT, 'content/guides');
for (const f of fs.existsSync(gdir) ? fs.readdirSync(gdir).filter(f => f.endsWith('.json')) : []) {
  const g = JSON.parse(fs.readFileSync(path.join(gdir, f), 'utf8'));
  for (const k of ['slug', 'title', 'description', 'date', 'html']) if (!g[k]) fail.push(`guide ${f}: missing ${k}`);
  if (/<script|<iframe|\son\w+=/i.test(g.html || '')) fail.push(`guide ${f}: disallowed markup`);
  if (!fs.existsSync(path.join(ROOT, 'docs/guides', g.slug, 'index.html'))) fail.push(`not built: guide ${g.slug}`);
}

for (const f of ['index.html', 'sitemap.xml', 'robots.txt', 'assets/app.js', 'assets/style.css', 'assets/consent.js', 'about/index.html', 'contact/index.html', 'privacy/index.html', 'terms/index.html', '47f40954b4664668ae3242c9c04c5836.txt'])
  if (!fs.existsSync(path.join(ROOT, 'docs', f))) fail.push(`missing docs/${f}`);

// AdSense readiness: cookie consent banner + Consent Mode v2 default on every page.
const home = fs.existsSync(path.join(ROOT, 'docs/index.html')) ? fs.readFileSync(path.join(ROOT, 'docs/index.html'), 'utf8') : '';
if (!home.includes('id="cookie-banner"')) fail.push('index.html: missing cookie consent banner');
if (!home.includes("gtag('consent','default'")) fail.push('index.html: missing Consent Mode v2 default');
if (!home.includes('assets/consent.js')) fail.push('index.html: missing consent.js');
const sitemap = fs.existsSync(path.join(ROOT, 'docs/sitemap.xml')) ? fs.readFileSync(path.join(ROOT, 'docs/sitemap.xml'), 'utf8') : '';
for (const p of ['about/', 'contact/', 'privacy/', 'terms/'])
  if (!sitemap.includes(`/${p}</loc>`)) fail.push(`sitemap: missing ${p}`);

// AdSense re-review guard (2026-12-30): noindex,follow pages stay out of sitemap.xml, every sitemap
// URL is indexable, ads.txt / AdSense head script stay in place, and no internal link is broken.
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'config.json'), 'utf8'));
const site = cfg.siteUrl.replace(/\/$/, '') + cfg.base;
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const locSet = new Set(locs);
const NOINDEX = 'name="robots" content="noindex,follow"';
const htmlFiles = fs.readdirSync(path.join(ROOT, 'docs'), { recursive: true }).filter(f => f.endsWith('.html')).map(f => String(f).replaceAll('\\', '/'));
let noindexPages = 0;
for (const rel of htmlFiles) {
  const src = fs.readFileSync(path.join(ROOT, 'docs', rel), 'utf8');
  const pageRel = rel === '404.html' ? '404.html' : rel.replace(/index\.html$/, '');
  const isNoindex = src.includes(NOINDEX);
  if (isNoindex) {
    noindexPages++;
    if (locSet.has(site + pageRel)) fail.push(`sitemap lists noindex page: ${pageRel}`);
  } else if (!rel.startsWith('pins/') && rel !== '404.html' && !locSet.has(site + pageRel)) {
    fail.push(`indexable page missing from sitemap: ${pageRel}`);
  }
  for (const m of src.matchAll(/href="(\/[^"#?]*)"/g)) {
    const target = path.join(ROOT, 'docs', m[1]);
    if (!fs.existsSync(target) && !fs.existsSync(path.join(target, 'index.html'))) fail.push(`broken internal link in ${rel}: ${m[1]}`);
  }
}
if (noindexPages === 0) fail.push('expected noindex,follow profession templates but found none');
if (cfg.adsenseClient && !home.includes(`adsbygoogle.js?client=${cfg.adsenseClient}`)) fail.push('index.html: missing AdSense head script');
if (cfg.adsTxt) {
  const adsTxt = fs.existsSync(path.join(ROOT, 'docs/ads.txt')) ? fs.readFileSync(path.join(ROOT, 'docs/ads.txt'), 'utf8').trim() : '';
  if (adsTxt !== cfg.adsTxt.trim()) fail.push('ads.txt: content does not match config.adsTxt');
}

if (fail.length) { console.error('CHECK FAILED\n' + fail.join('\n')); process.exit(1); }
console.log(`check ok: ${profs.length} professions, ${locs.length} sitemap URLs, ${noindexPages} noindex,follow pages`);
