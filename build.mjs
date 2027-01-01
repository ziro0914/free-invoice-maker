// Static site generator for Free Invoice Maker. Usage: node build.mjs
// Inputs:  config.json, data/professions.json, content/guides/*.json, src/*
// Output:  docs/ (served by GitHub Pages)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.join(ROOT, 'docs');
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'config.json'), 'utf8'));
const professions = readJson('data/professions.json', []);
const guides = fs.existsSync(path.join(ROOT, 'content/guides'))
  ? fs.readdirSync(path.join(ROOT, 'content/guides')).filter(f => f.endsWith('.json'))
      .map(f => JSON.parse(fs.readFileSync(path.join(ROOT, 'content/guides', f), 'utf8')))
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  : [];

const BASE = cfg.base;               // e.g. "/free-invoice-maker/"
const SITE = cfg.siteUrl.replace(/\/$/, '') + BASE; // absolute URL root, trailing slash
const BUILD_DATE = new Date().toISOString().slice(0, 10);

function readJson(rel, fallback) {
  const p = path.join(ROOT, rel);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : fallback;
}
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const url = rel => BASE + rel;
const abs = rel => SITE + rel;

function write(rel, html) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

function analytics() {
  if (!cfg.gaId && !cfg.adsenseClient) return '';
  // Google Consent Mode v2 defaults must run before gtag config and before AdSense loads.
  // Nothing is granted until the visitor clicks Accept in the cookie banner (see src/consent.js).
  let s = `<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
(function(){var c='denied';try{if(localStorage.getItem('fim.consent.v1')==='granted')c='granted';}catch(e){}
gtag('consent','default',{ad_storage:c,ad_user_data:c,ad_personalization:c,analytics_storage:c,functionality_storage:'granted',security_storage:'granted',wait_for_update:500});})();
gtag('js',new Date());</script>`;
  if (cfg.gaId) {
    s += `<script async src="https://www.googletagmanager.com/gtag/js?id=${cfg.gaId}"></script>
<script>gtag('config','${cfg.gaId}');</script>`;
  }
  if (cfg.adsenseClient) {
    s += `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${cfg.adsenseClient}" crossorigin="anonymous"></script>`;
  }
  return s;
}

function consentBanner() {
  return `<div id="cookie-banner" class="cookie-banner" role="dialog" aria-label="Cookie consent" hidden>
  <div class="wrap">
    <p>We use essential storage to run the invoice maker, and with your permission cookies for analytics and ads. See our <a href="${url('privacy/#cookies')}">Privacy Policy</a>.</p>
    <div class="cookie-actions">
      <button type="button" class="btn primary" data-consent="granted">Accept</button>
      <button type="button" class="btn" data-consent="denied">Decline</button>
    </div>
  </div>
</div>`;
}

function productBox() {
  const p = (cfg.products || []).find(x => x.url);
  if (!p) return '';
  return `<aside class="partner product"><strong>${esc(p.headline)}</strong> ${esc(p.text)} <a href="${esc(p.url)}" rel="noopener" target="_blank">${esc(p.cta)} →</a></aside>`;
}

function partnerBox(context) {
  const p = (cfg.partners || []).find(x => x.url);
  if (!p) return '';
  return `<aside class="partner"><strong>${esc(p.headline)}</strong> ${esc(p.text)} <a href="${esc(p.url)}" rel="sponsored noopener" target="_blank">${esc(p.cta)} →</a></aside>`;
}

function layout({ title, description, rel, body, jsonld = [], tool = false, noindex = false }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex,follow">\n' : ''}<link rel="canonical" href="${abs(rel)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${abs(rel)}">
<meta name="twitter:card" content="summary">
${cfg.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(cfg.googleSiteVerification)}">` : ''}
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%230f766e'/%3E%3Cpath d='M9 8h14M9 14h14M9 20h9' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="stylesheet" href="${url('assets/style.css')}?v=${BUILD_DATE}">
${jsonld.map(j => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
${analytics()}
</head>
<body>
<header class="site"><div class="wrap">
  <a class="brand" href="${url('')}">Free<b>Invoice</b>Maker</a>
  <nav><a href="${url('invoice-templates/')}">Templates</a><a href="${url('guides/')}">Guides</a><a href="${url('tools/')}">Free tools</a><a href="${url('shop/')}">Shop</a></nav>
</div></header>
<main>${body}</main>
<footer class="site"><div class="wrap">
  <p><a href="${url('')}">Invoice generator</a><a href="${url('invoice-templates/')}">Invoice templates</a><a href="${url('guides/')}">Guides</a><a href="${url('tools/')}">Free tools</a><a href="${url('shop/')}">Shop</a><a href="${url('tools/etsy-fee-calculator/')}">Etsy fee calculator</a><a href="${url('about/')}">About</a><a href="${url('contact/')}">Contact</a><a href="${url('privacy/')}">Privacy</a><a href="${url('terms/')}">Terms</a><a href="${url('privacy/#cookies')}" data-consent-open>Cookie settings</a></p>
  <p>© ${new Date().getFullYear()} Free Invoice Maker. Free forever, no sign-up. Your data stays in your browser. Not tax or legal advice.</p>
</div></footer>
${consentBanner()}
${tool ? `<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js" defer></script>
<script src="${url('assets/app.js')}?v=${BUILD_DATE}" defer></script>` : ''}
<script src="${url('assets/consent.js')}?v=${BUILD_DATE}" defer></script>
</body>
</html>
`;
}

function toolHtml() {
  return `<section class="wrap tool">
<form id="invoice-form" class="card" autocomplete="on" onsubmit="return false">
  <fieldset><legend>From (your business)</legend>
    <div class="grid2">
      <label>Business / your name<input name="biz_name" placeholder="Jane Doe Studio"></label>
      <label>Email<input name="biz_email" type="email" placeholder="you@example.com"></label>
      <label>Phone<input name="biz_phone" placeholder="+1 555 0100"></label>
      <label>Logo (optional)<input name="logo" type="file" accept="image/png,image/jpeg"></label>
    </div>
    <label>Address<textarea name="biz_address" rows="2" placeholder="123 Main St&#10;Austin, TX 78701"></textarea></label>
    <button type="button" id="logo-clear" class="btn" style="margin-top:6px;padding:4px 10px;font-size:13px">Remove logo</button>
  </fieldset>
  <fieldset><legend>Bill to (client)</legend>
    <div class="grid2">
      <label>Client name<input name="client_name" placeholder="Acme Inc."></label>
      <label>Client email<input name="client_email" type="email" placeholder="billing@acme.com"></label>
    </div>
    <label>Client address<textarea name="client_address" rows="2"></textarea></label>
  </fieldset>
  <fieldset><legend>Invoice details</legend>
    <div class="grid2">
      <label>Invoice #<input name="number"></label>
      <label>Currency<select name="currency"></select></label>
      <label>Issue date<input name="issued" type="date"></label>
      <label>Due date<input name="due" type="date"></label>
    </div>
  </fieldset>
  <fieldset><legend>Line items</legend>
    <div class="item-head"><span>Description</span><span>Qty</span><span>Rate</span><span style="text-align:right">Amount</span><span></span></div>
    <div id="items"></div>
    <button type="button" id="add-item" class="btn" style="margin-top:4px">+ Add line</button>
  </fieldset>
  <fieldset>
    <div class="grid2">
      <label>Tax rate (%)<input name="tax" type="number" step="any" min="0"></label>
      <label>Discount (amount)<input name="discount" type="number" step="any" min="0"></label>
    </div>
    <label>Notes &amp; payment terms<textarea name="notes" rows="3"></textarea></label>
  </fieldset>
  <p class="small">Saved automatically in this browser only. Nothing is uploaded.</p>
</form>
<div class="sticky">
  <div class="actions no-print" style="margin-bottom:10px">
    <button type="button" id="download" class="btn primary">Download PDF</button>
    <button type="button" id="print" class="btn">Print</button>
    <button type="button" id="reset" class="btn">New invoice</button>
  </div>
  <div id="preview" aria-live="polite"></div>
</div>
</section>`;
}

const appJsonld = (name, rel) => ({
  '@context': 'https://schema.org', '@type': 'WebApplication', name, url: abs(rel),
  applicationCategory: 'BusinessApplication', operatingSystem: 'Any', browserRequirements: 'Requires JavaScript',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
});
const faqJsonld = faq => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
});
const faqHtml = faq => `<h2>FAQ</h2><div class="faq">${faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>`;
const profLinks = (exclude) => `<ul class="links">${professions.filter(p => p.slug !== exclude)
  .map(p => `<li><a href="${url(`invoice-template/${p.slug}/`)}">${esc(p.name)} invoice template</a></li>`).join('')}</ul>`;

// AdSense "low value content" cleanup (2026-12-30).
// The profession templates are generated from one layout (~300 words each), so only a small
// curated set stays indexable: the deepest pages and the ones the guides actually link to.
// Every other template page stays live for visitors (and is still followed) but gets
// <meta name="robots" content="noindex,follow"> and is left out of sitemap.xml.
// Professions added by later daily runs default to noindex unless listed here.
const INDEXED_TEMPLATES = new Set([
  'freelance-writer', 'graphic-designer', 'web-developer', 'consultant',
  'contractor', 'photographer', 'videographer', 'virtual-assistant',
]);
const isIndexableTemplate = slug => INDEXED_TEMPLATES.has(slug);
const indexedProfLinks = (exclude) => `<ul class="links">${professions.filter(p => isIndexableTemplate(p.slug) && p.slug !== exclude)
  .map(p => `<li><a href="${url(`invoice-template/${p.slug}/`)}">${esc(p.name)} invoice template</a></li>`).join('')}</ul>`;

const HOME_FAQ = [
  { q: 'Is this invoice generator really free?', a: 'Yes. There is no sign-up, no watermark and no limit on invoices. The tool runs in your browser, so we never see or store your invoices. The site is supported by ads and partner links.' },
  { q: 'Where is my data stored?', a: 'Your business details, logo and next invoice number are saved in your own browser (local storage) so the next invoice is faster. Client details and line items are never uploaded anywhere. Clearing your browser data removes them.' },
  { q: 'What should an invoice include?', a: 'At minimum: your name or business name and contact details, the client’s name, a unique invoice number, issue and due dates, a description of each item or service with quantity and rate, the total due, and how to pay. Some countries require tax IDs or VAT details, so check local rules.' },
  { q: 'Can I add my logo and change the currency?', a: 'Yes. Upload a PNG or JPG logo under 500 KB and choose from 14 currencies including USD, EUR, GBP, CAD and AUD. You can also add a tax rate and a discount.' }
];

function buildHome() {
  const rel = '';
  const body = `<section class="wrap hero">
  <h1>Free Invoice Generator — Make a PDF Invoice in 60 Seconds</h1>
  <p>Fill in the form, see a live preview and download a professional PDF invoice. No sign-up, no watermark, and your data never leaves your browser.</p>
  <div class="badges"><span>No account needed</span><span>No watermark</span><span>14 currencies</span><span>Works on phone</span></div>
</section>
${toolHtml()}
<article class="wrap content">
  ${productBox()}
  ${partnerBox('home')}
  <h2>How to make an invoice</h2>
  <ol>
    <li>Enter your business name, contact details and (optionally) your logo. They are remembered for next time.</li>
    <li>Add your client's name and billing address.</li>
    <li>List each product or service with quantity and rate. Totals, tax and discount are calculated for you.</li>
    <li>Add payment terms — when payment is due and how to pay (bank transfer, PayPal, card link).</li>
    <li>Click <strong>Download PDF</strong> and email it to your client. The invoice number increments automatically.</li>
  </ol>
  <h2>Invoice templates by profession</h2>
  <p>Start from a template pre-filled with typical line items and payment terms for your trade:</p>
  ${indexedProfLinks()}
  <p><a href="${url('invoice-templates/')}">Browse all ${professions.length} invoice templates →</a></p>
  ${guides.length ? `<h2>Latest guides</h2><ul>${guides.slice(0, 6).map(g => `<li><a href="${url(`guides/${g.slug}/`)}">${esc(g.title)}</a></li>`).join('')}</ul>` : ''}
  ${faqHtml(HOME_FAQ)}
</article>`;
  write('index.html', layout({
    title: 'Free Invoice Generator — Create & Download PDF Invoices | No Sign-Up',
    description: 'Create a professional invoice in seconds. Free invoice generator with logo, tax, discounts and 14 currencies. Download as PDF — no sign-up, no watermark.',
    rel, body, tool: true, jsonld: [appJsonld('Free Invoice Maker', rel), faqJsonld(HOME_FAQ)]
  }));
}

function buildProfession(p) {
  const rel = `invoice-template/${p.slug}/`;
  const prefill = { slug: p.slug, items: p.items, payment_terms: p.payment_terms };
  const body = `<section class="wrap hero">
  <h1>Free ${esc(p.name)} Invoice Template</h1>
  <p>${esc(p.intro[0])}</p>
  <div class="badges"><span>Pre-filled for ${esc(p.plural.toLowerCase())}</span><span>Download as PDF</span><span>No sign-up</span></div>
</section>
<script>window.FIM_PREFILL=${JSON.stringify(prefill)};</script>
${toolHtml()}
<article class="wrap content">
  <p>${esc(p.intro[1])}</p>
  ${productBox()}
  ${partnerBox(p.slug)}
  <h2>Invoicing tips for ${esc(p.plural.toLowerCase())}</h2>
  <ul>${p.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
  <h2>Typical line items</h2>
  <ul>${p.items.map(i => `<li>${esc(i.desc)}</li>`).join('')}</ul>
  <p class="small">Rates shown are examples only — edit them to match your pricing.</p>
  ${faqHtml(p.faq)}
  <h2>More invoice templates</h2>
  ${indexedProfLinks(p.slug)}
  <p><a href="${url('invoice-templates/')}">See all invoice templates →</a></p>
</article>`;
  write(rel + 'index.html', layout({
    title: p.title, description: p.description, rel, body, tool: true, noindex: !isIndexableTemplate(p.slug),
    jsonld: [appJsonld(`${p.name} Invoice Generator`, rel), faqJsonld(p.faq), {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Invoice templates', item: abs('invoice-templates/') },
        { '@type': 'ListItem', position: 2, name: `${p.name} invoice template`, item: abs(rel) }]
    }]
  }));
}

function buildHub() {
  const rel = 'invoice-templates/';
  const body = `<section class="wrap hero"><h1>Free Invoice Templates by Profession</h1>
<p>${professions.length} free invoice templates pre-filled with typical services, rates and payment terms. Pick yours, edit and download a PDF.</p></section>
<article class="wrap content">${profLinks()}</article>`;
  write(rel + 'index.html', layout({
    title: 'Free Invoice Templates by Profession (PDF) | Free Invoice Maker',
    description: `Browse ${professions.length} free invoice templates for freelancers, trades and creatives. Pre-filled line items and payment terms. Download as PDF.`,
    rel, body
  }));
}

function buildGuides() {
  const rel = 'guides/';
  const list = guides.map(g => `<li><a href="${url(`guides/${g.slug}/`)}">${esc(g.title)}</a> <span class="small">${esc(g.date)}</span></li>`).join('');
  write(rel + 'index.html', layout({
    title: 'Invoicing Guides for Freelancers | Free Invoice Maker',
    description: 'Practical guides on invoicing, getting paid on time, payment terms, late fees and freelance pricing.',
    rel, body: `<section class="wrap hero"><h1>Invoicing guides</h1><p>Practical, no-fluff advice on getting paid.</p></section>
<article class="wrap content"><ul>${list || '<li>Coming soon.</li>'}</ul></article>`
  }));
  for (const g of guides) {
    const grel = `guides/${g.slug}/`;
    write(grel + 'index.html', layout({
      title: g.title + ' | Free Invoice Maker', description: g.description, rel: grel,
      jsonld: [{ '@context': 'https://schema.org', '@type': 'Article', headline: g.title, datePublished: g.date, dateModified: g.updated || g.date, description: g.description }],
      body: `<article class="wrap content"><p class="small"><a href="${url('guides/')}">Guides</a> · ${esc(g.date)}${g.updated ? ` · Updated ${esc(g.updated)}` : ''}</p>
<h1>${esc(g.title)}</h1>${g.html}
${productBox()}
${partnerBox(g.slug)}
<p><a href="${url('')}"><strong>Create a free invoice now →</strong></a></p></article>`
    }));
  }
}

function buildTools() {
  const rel = 'tools/etsy-fee-calculator/';
  const prod = 'https://ziroflux4.gumroad.com/l/etsy-profit-calculator';
  const field = (id, label, v, step = '0.01') => `<label>${label}<input id="${id}" type="number" inputmode="decimal" min="0" step="${step}" value="${v}"></label>`;
  const faq = [
    ['How much does Etsy take per sale?', 'For a US shop: a $0.20 listing fee, a 6.5% transaction fee on the item price plus shipping, and payment processing of 3% + $0.25 on the order total. That is usually 10-12% of the order. A sale from Offsite Ads adds 15% (12% for shops over $10k a year), capped at $100 per order.'],
    ['Does Etsy charge fees on shipping?', 'Yes. The 6.5% transaction fee and payment processing are both charged on the shipping you charge the buyer, not only on the item price.'],
    ['Is sales tax included?', 'No. Sales tax or VAT that Etsy collects from buyers is passed to the tax authority and is not your income, so this calculator leaves it out.'],
  ];
  write(`${rel}index.html`, layout({
    title: 'Etsy Fee Calculator 2026: Fees, Profit & Margin | Free',
    description: 'Free Etsy fee calculator. Enter your price, shipping and costs to see every Etsy fee, your profit, your margin and the price you need. US, UK, Canada, Australia.',
    rel,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
    body: `<section class="wrap hero"><h1>Etsy Fee Calculator</h1><p>See every Etsy fee on a sale, what you actually keep, and the price you need for your target margin. Free, no sign-up.</p></section>
<section class="wrap tool" style="margin:18px auto 40px">
<form class="card" onsubmit="return false" id="etsy">
  <fieldset><legend>Your sale</legend><div class="grid2">
    <label>Shop country<select id="cty"><option value="us">United States</option><option value="uk">United Kingdom</option><option value="ca">Canada</option><option value="au">Australia</option><option value="eu">Eurozone</option></select></label>
    ${field('price', 'Item price', 28)}${field('ship', 'Shipping you charge', 6)}
    ${field('mat', 'Materials + packaging', 5.7)}${field('post', 'Postage you pay', 7.5)}
    ${field('ads', 'Etsy Ads cost per sale', 0)}${field('target', 'Target margin %', 30, '1')}
    <label style="display:flex;gap:8px;align-items:center;padding-top:18px"><input id="offsite" type="checkbox" style="width:auto;margin:0">Sale came from Offsite Ads</label>
  </div></fieldset>
</form>
<div class="card" id="out" aria-live="polite"></div>
</section>
<article class="wrap content">
${(cfg.products || []).length ? `<aside class="partner product"><strong>Have more than one listing?</strong> The Etsy Seller Profit Calculator spreadsheet does this for up to 50 products at once, flags listings that lose money, adds labour cost and shows your monthly shop profit. Excel + Google Sheets. <a href="${prod}" rel="noopener" target="_blank">Get it ($7) →</a></aside>` : ''}
<h2>Etsy fees explained</h2>
${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
<p class="small">Fee rates from Etsy's published fee schedule as of October 2026. Check etsy.com/legal/fees for your country. Not tax or accounting advice.</p>
</article>
<script>
(function(){
var F={us:[.065,.03,.25,.20,0,'$'],uk:[.065,.04,.20,.16,.0032,'£'],ca:[.065,.03,.25,.27,0,'C$'],au:[.065,.03,.25,.30,0,'A$'],eu:[.065,.04,.30,.18,0,'€']};
function v(id){return parseFloat(document.getElementById(id).value)||0}
function run(){
 var f=F[document.getElementById('cty').value],c=f[5],off=document.getElementById('offsite').checked;
 var p=v('price'),s=v('ship'),tot=p+s,costs=v('mat')+v('post')+v('ads'),t=v('target')/100;
 var lines=[['Listing fee',f[3]],['Transaction fee (6.5%)',tot*f[0]],['Payment processing',tot*f[1]+f[2]],['Regulatory fee',tot*f[4]],['Offsite Ads',off?Math.min(tot*.15,100):0]];
 var fees=lines.reduce(function(a,l){return a+l[1]},0),profit=tot-fees-costs,m=tot?profit/tot:0;
 var pct=f[0]+f[1]+f[4]+(off?.15:0),need=(costs+f[3]+f[2])/(1-pct-t)-s;
 function $(x){return (x<0?'-':'')+c+Math.abs(x).toFixed(2)}
 document.getElementById('out').innerHTML='<h2 style="margin-top:0">Result</h2><table style="width:100%">'+
  '<tr><td>Order total</td><td style="text-align:right">'+$(tot)+'</td></tr>'+
  lines.filter(function(l){return l[1]>0}).map(function(l){return '<tr><td>'+l[0]+'</td><td style="text-align:right">-'+$(l[1])+'</td></tr>'}).join('')+
  '<tr><td><b>Total Etsy fees</b></td><td style="text-align:right"><b>'+$(fees)+'</b> ('+(tot?(fees/tot*100).toFixed(1):0)+'%)</td></tr>'+
  '<tr><td>Your costs</td><td style="text-align:right">-'+$(costs)+'</td></tr>'+
  '<tr><td><b>Profit per sale</b></td><td style="text-align:right;font-size:1.3em"><b>'+$(profit)+'</b></td></tr>'+
  '<tr><td>Margin</td><td style="text-align:right">'+(m*100).toFixed(1)+'%</td></tr></table>'+
  '<p>Item price for a '+(t*100).toFixed(0)+'% margin: <b>'+(pct+t<1&&need>0?$(need):'n/a')+'</b></p>';
}
document.getElementById('etsy').addEventListener('input',run);run();
})();
</script>`
  }));
}

// Free calculators that each lead to one paid spreadsheet. compute(v) runs in the browser and returns [[label, value, bold?], ...].
const CALCS = [
  {
    slug: 'freelance-hourly-rate-calculator', name: 'Freelance hourly rate calculator',
    title: 'Freelance Hourly Rate Calculator: What Should I Charge? | Free',
    description: 'Free freelance rate calculator. Enter the income you want, your costs, tax and time off to get your minimum hourly, day and monthly rate.',
    h1: 'Freelance Hourly Rate Calculator', intro: 'Work out the minimum hourly rate that pays your salary, business costs and taxes, after holidays and unbilled admin time.',
    fields: [['income', 'Take-home pay you want per year', 60000, '100'], ['costs', 'Business costs per year (software, gear, insurance)', 4000, '100'],
      ['tax', 'Tax rate % (income + self-employment)', 25, '1'], ['weeks', 'Weeks off per year (holiday, sick)', 6, '1'],
      ['hours', 'Hours worked per week', 40, '1'], ['bill', 'Billable share of your hours %', 65, '1']],
    compute: `var gross=(v.income+v.costs)/Math.max(.01,1-v.tax/100),hrs=(52-v.weeks)*v.hours*v.bill/100,h=hrs?gross/hrs:0;
return [['Revenue you need per year',m(gross)],['Billable hours per year',hrs.toFixed(0)],['Minimum hourly rate',m(h),1],['Day rate (8h)',m(h*8)],['Monthly retainer equivalent',m(gross/12)]];`,
    cta: ['Want quotes and scenarios too?', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How do I calculate my freelance hourly rate?', 'Add the take-home pay you want to your yearly business costs, gross it up for tax, then divide by the hours you can actually bill in a year: weeks worked × hours per week × your billable share.'],
      ['Why is the billable share so low?', 'Most freelancers spend 30-40% of their time on sales, admin, invoicing and learning. Those hours earn nothing directly, so your rate on billable hours has to cover them.']],
  },
  {
    slug: 'reorder-point-calculator', name: 'Reorder point calculator',
    title: 'Reorder Point Calculator for Small Shops: When to Reorder | Free',
    description: 'Free reorder point calculator. Enter daily sales, supplier lead time and safety stock to see when to reorder and how many units to order.',
    h1: 'Reorder Point Calculator', intro: 'Find the stock level at which you should reorder, so you never run out of your best sellers while waiting for the supplier.',
    fields: [['sold', 'Units sold in the last 30 days', 90, '1'], ['lead', 'Supplier lead time (days)', 14, '1'], ['safety', 'Safety stock (days of sales)', 7, '1'],
      ['onhand', 'Units on hand now', 60, '1'], ['cover', 'Days of stock each order should cover', 30, '1'], ['cost', 'Unit cost', 4.5, '0.01']],
    compute: `var d=v.sold/30,rop=Math.ceil(d*(v.lead+v.safety)),qty=Math.ceil(d*v.cover),left=d?(v.onhand-rop)/d:0;
return [['Average daily sales',d.toFixed(1)],['Reorder point (units)',rop,1],[v.onhand<=rop?'Status':'Days until you need to reorder',v.onhand<=rop?'REORDER NOW':left.toFixed(0)+' days',1],['Suggested order quantity',qty],['Order cost',m(qty*v.cost)]];`,
    cta: ['Tracking more than a few products?', 'The Small Business Inventory & Stock Tracker spreadsheet does this for up to 300 SKUs from your sales log, with automatic reorder alerts, a reorder list and a stock value dashboard. Excel + Google Sheets.', 'Get it ($12)', 'https://ziroflux4.gumroad.com/l/inventory-tracker'],
    faq: [['What is a reorder point?', 'The stock level that tells you to place a new order. It equals average daily sales × (supplier lead time + safety days). When stock falls to it, the new order arrives just before you run out.'],
      ['How much safety stock do I need?', 'A common start is one to two weeks of sales. Use more if your supplier is unreliable or sales swing a lot, less for slow or cheap items.']],
  },
  {
    slug: 'freelance-project-price-calculator', name: 'Freelance project price calculator',
    title: 'Freelance Project Price Calculator: Hourly to Fixed Quote | Free',
    description: 'Free project price calculator. Turn your hourly rate and estimated hours into a fixed-price quote with a buffer for surprises, expenses and a deposit.',
    h1: 'Freelance Project Price Calculator', intro: 'Convert your hourly rate and time estimate into a fixed project quote, with a safety buffer, pass-through expenses and a deposit amount.',
    fields: [['hours', 'Estimated hours for the project', 20, '1'], ['rate', 'Your hourly rate', 60, '1'], ['buffer', 'Buffer for revisions and surprises %', 15, '1'],
      ['exp', 'Expenses to pass on (stock assets, fees)', 50, '1'], ['dep', 'Deposit % upfront', 50, '1']],
    compute: `var labor=v.hours*v.rate*(1+v.buffer/100),total=labor+v.exp,eff=v.hours?labor/v.hours:0;
return [['Labor (hours x rate + buffer)',m(labor)],['Expenses',m(v.exp)],['Fixed project price',m(total),1],['Deposit upfront',m(total*v.dep/100)],['Balance on delivery',m(total-total*v.dep/100)],['Hourly rate if it takes the estimated hours',m(eff)]];`,
    cta: ['Quote more projects with less guesswork', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How do I turn an hourly rate into a fixed project price?', 'Estimate the hours honestly, multiply by your hourly rate, add a buffer for revisions and surprises, then add any expenses you pass on. The result is your fixed price; a deposit is a share of it paid upfront.'],
      ['How big should the buffer be?', 'There is no universal number. Many freelancers add roughly 10-20% for well-defined work and more when the scope is vague or the client is new. Spell out the number of revision rounds in the quote.']],
  },
  {
    slug: 'self-employed-tax-set-aside-calculator', name: 'Self-employed tax set-aside calculator',
    title: 'Self-Employed Tax Set-Aside Calculator (US Estimate) | Free',
    description: 'Free self-employed tax calculator. Estimate self-employment tax, income tax and state tax, then see how much of every invoice to set aside and your quarterly payment.',
    h1: 'Self-Employed Tax Set-Aside Calculator', intro: 'A rough US estimate of how much of your freelance income to put aside for taxes: self-employment tax, income tax and state tax, plus a quarterly amount and a set-aside per invoice. Not tax advice.',
    fields: [['profit', 'Expected net profit for the year (income minus business expenses)', 60000, '100'], ['fed', 'Estimated federal income tax rate % (effective, after deductions)', 12, '1'],
      ['state', 'State and local tax rate % (0 if none)', 4, '1'], ['inv', 'An invoice amount to check', 1000, '1']],
    compute: `var se=v.profit*.9235*.153,inc=Math.max(0,v.profit-se/2)*v.fed/100,st=v.profit*v.state/100,tot=se+inc+st,pc=v.profit?tot/v.profit*100:0;
return [['Self-employment tax (15.3% of 92.35%)',m(se)],['Federal income tax (estimate)',m(inc)],['State and local tax (estimate)',m(st)],['Total to set aside per year',m(tot),1],['Share of net profit',pc.toFixed(1)+'%',1],['Quarterly payment (total / 4)',m(tot/4)],['Set aside from a '+m(v.inv)+' invoice',m(v.inv*pc/100)]];`,
    cta: ['Keep your income, expenses and quarterly set-aside in one place', 'The Self-Employed Tax Organizer 2026 (US) spreadsheet has income, expense and mileage logs, Schedule C totals by line, a quarterly tax set-aside estimate, 1099 totals and missing-receipt flags. It is an organizer, not tax advice.', 'Get it ($12)', 'https://ziroflux4.gumroad.com/l/tax-organizer'],
    faq: [['How much should a freelancer set aside for taxes?', 'It depends on income, deductions, filing status and state. Many guides cite a rough 25-30% of net profit as a starting point, and some people need more. Use this calculator for a ballpark and confirm the real figure with the IRS or a tax professional.'],
      ['How is self-employment tax calculated?', 'In the US it is generally 15.3% (12.4% Social Security plus 2.9% Medicare) applied to 92.35% of net self-employment earnings. This calculator ignores the Social Security wage-base cap and any additional Medicare tax, so check the current rules if your income is high.']],
  },
  {
    slug: 'invoice-late-fee-calculator', name: 'Invoice late fee calculator',
    title: 'Invoice Late Fee Calculator: Flat vs Compounding | Free',
    description: 'Free late fee calculator for invoices. Enter the amount, monthly late fee % and months overdue to see the fee with simple and compounding interest, plus the new balance.',
    h1: 'Invoice Late Fee Calculator', intro: 'See what a late payment fee comes to on an overdue invoice, with a flat monthly percentage or compounding, plus an optional one-off fee. Check your local rules on what you may charge.',
    fields: [['amt', 'Invoice amount', 5000, '1'], ['rate', 'Late fee % per month', 1.5, '0.1'], ['months', 'Months overdue', 3, '0.1'], ['flat', 'One-off flat late fee (0 if none)', 0, '1']],
    compute: `var s=v.amt*v.rate/100*v.months,c=v.amt*Math.pow(1+v.rate/100,v.months)-v.amt;
return [['Fee, simple (on original amount)',m(s+v.flat)],['New balance, simple',m(v.amt+s+v.flat),1],['Fee, compounding monthly',m(c+v.flat)],['New balance, compounding',m(v.amt+c+v.flat),1],['Equivalent yearly rate (simple)',(v.rate*12).toFixed(1)+'%'],['Fee per extra month (simple)',m(v.amt*v.rate/100)]];`,
    cta: ['Spot overdue invoices before they get old', 'The Freelancer Invoice & Bookkeeping Kit spreadsheet has an invoice log with overdue alerts, expenses and mileage, a monthly profit dashboard and a tax set-aside. Excel + Google Sheets.', 'Get it ($12)', 'https://ziroflux4.gumroad.com/l/freelancer-kit'],
    faq: [['How do you calculate a late fee on an invoice?', 'For a simple monthly fee, multiply the invoice amount by the monthly rate and by the months overdue. For example, 1.5% a month on $5,000 is $75 a month, or $225 after three months. With compounding, each month the fee is charged on the growing balance.'],
      ['Can I charge a late fee on any invoice?', 'Only if your agreement or invoice terms say so, and many places cap or regulate late fees and interest. State the rate and due date on the invoice up front and check your local rules or a professional before charging.']],
  },
  {
    slug: 'vat-gst-sales-tax-invoice-calculator', name: 'VAT, GST and sales tax invoice calculator',
    title: 'VAT / GST / Sales Tax Calculator for Invoices (Add or Remove Tax) | Free',
    description: 'Free invoice tax calculator. Add VAT, GST or sales tax to a price, or remove it from a tax-inclusive total, and see the net, tax and gross amounts.',
    h1: 'VAT, GST and Sales Tax Invoice Calculator', intro: 'Add tax to a net price, or work backwards from a tax-inclusive total to find the net amount and the tax. Works for VAT, GST, HST or sales tax at any rate. Check which rate applies to you with your tax authority.',
    fields: [['net', 'Net amount (before tax)', 1000, '1'], ['rate', 'Tax rate %', 20, '0.1'], ['gross', 'Tax-inclusive total (to remove tax from)', 1200, '1']],
    compute: `var r=v.rate/100,tax=v.net*r,g=v.net+tax,n2=v.gross/(1+r),t2=v.gross-n2;
return [['Tax on the net amount',m(tax)],['Invoice total including tax',m(g),1],['Net amount inside the tax-inclusive total',m(n2),1],['Tax inside the tax-inclusive total',m(t2)]];`,
    cta: ['Keep every invoice and its tax in one place', 'The Freelancer Invoice & Bookkeeping Kit spreadsheet has an invoice log with overdue alerts, expenses and mileage, a monthly profit dashboard and a tax set-aside. Excel + Google Sheets.', 'Get it ($12)', 'https://ziroflux4.gumroad.com/l/freelancer-kit'],
    faq: [['How do I add VAT, GST or sales tax to an invoice?', 'Multiply the net amount by the tax rate to get the tax, then add it to the net amount. For example, 20% on 1,000 is 200, so the invoice total is 1,200.'],
      ['How do I remove tax from a total that already includes it?', 'Divide the tax-inclusive total by 1 plus the rate. For example, 1,200 divided by 1.20 is 1,000 net, so 200 of it is tax. Do not just subtract 20% of 1,200, which would give the wrong answer. Whether you must charge tax at all depends on your location and registration, so check with your tax authority.']],
  },
  {
    slug: 'profit-margin-vs-markup-calculator', name: 'Profit margin vs markup calculator',
    title: 'Profit Margin vs Markup Calculator: Price From Cost | Free',
    description: 'Free margin vs markup calculator. Enter your cost and a target margin or markup to get the selling price, profit and the equivalent figure on the other basis.',
    h1: 'Profit Margin vs Markup Calculator', intro: 'Margin is profit as a share of the price; markup is profit as a share of your cost. Enter your cost and either figure to see the price, the profit and the other number.',
    fields: [['cost', 'Your cost (materials, subcontractors, your time)', 1800, '1'], ['margin', 'Target profit margin %', 40, '0.1'], ['markup', 'Or a markup % you were planning to use', 30, '0.1']],
    compute: `var mg=Math.min(v.margin,99.9)/100,p=v.cost/(1-mg),mu=v.cost?(p/v.cost-1)*100:0,p2=v.cost*(1+v.markup/100),mg2=p2?(p2-v.cost)/p2*100:0;
return [['Price for a '+v.margin+'% margin',m(p),1],['Profit at that price',m(p-v.cost)],['Same price as a markup on cost',mu.toFixed(1)+'%'],['Price with a '+v.markup+'% markup',m(p2),1],['Profit at that price',m(p2-v.cost)],['Actual margin of that markup',mg2.toFixed(1)+'%',1]];`,
    cta: ['Price jobs with your real numbers', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['What is the difference between margin and markup?', 'Markup is profit divided by cost; margin is profit divided by the selling price. The same sale gives a bigger markup than margin. For example, a $1,800 cost sold at $3,000 is a 40% margin but a 66.7% markup.'],
      ['How do I price a job for a target margin?', 'Divide your cost by 1 minus the margin, for example $1,800 / (1 - 0.40) = $3,000. Multiplying the cost by 1.40 would give $2,520, which is only a 28.6% margin. Remember to include your own time in the cost.']],
  },
  {
    slug: 'freelance-retainer-fee-calculator', name: 'Freelance retainer fee calculator',
    title: 'Freelance Retainer Fee Calculator: Monthly Price | Free',
    description: 'Free retainer fee calculator. Turn your hourly rate and reserved hours into a monthly retainer, with a commitment discount and overage hours billed at full rate.',
    h1: 'Freelance Retainer Fee Calculator', intro: 'Price a monthly retainer from your standard hourly rate, the hours the client reserves and an optional commitment discount, then see the effective hourly rate and what extra hours add.',
    fields: [['rate', 'Your standard hourly rate', 100, '1'], ['hours', 'Hours reserved per month', 20, '1'], ['disc', 'Commitment discount %', 10, '1'], ['extra', 'Extra hours beyond the retainer this month', 5, '1']],
    compute: `var full=v.rate*v.hours,fee=full*(1-v.disc/100),eff=v.hours?fee/v.hours:0,over=v.extra*v.rate;
return [['Hours x standard rate',m(full)],['Monthly retainer fee',m(fee),1],['Effective hourly rate',m(eff)],['Extra hours at full rate',m(over)],['Invoice total this month',m(fee+over),1],['Retainer value per year',m(fee*12)]];`,
    cta: ['Price retainers and projects with real numbers', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How do I calculate a monthly retainer?', 'Multiply your standard hourly rate by the hours the client reserves each month, then decide whether to give a small commitment discount. For example, 20 hours at $100 is $2,000; with a 10% discount the retainer is $1,800, an effective $90 per hour.'],
      ['Should a retainer be cheaper than my hourly rate?', 'Practices differ. Some freelancers give a modest discount, often described as roughly 5-15%, in return for guaranteed income, while others charge a premium for reserving their availability. Bill hours beyond the commitment at your full rate and state in writing whether unused hours roll over.']],
  },
  {
    slug: 'freelance-day-rate-calculator', name: 'Freelance day rate calculator',
    title: 'Freelance Day Rate Calculator: From Income Goal | Free',
    description: 'Free day rate calculator for freelancers and contractors. Turn a take-home income goal, expenses, tax set-aside, time off and billable share into a daily and hourly rate.',
    h1: 'Freelance Day Rate Calculator', intro: 'Work out the day rate you need from your yearly take-home goal, business expenses, a tax set-aside, weeks off and the share of working days you can really bill.',
    fields: [['goal', 'Yearly take-home income goal', 60000, '1'], ['exp', 'Yearly business expenses', 6000, '1'], ['tax', 'Tax set-aside % of revenue', 25, '1'], ['off', 'Weeks off per year (holidays, sick, public holidays)', 6, '1'], ['dpw', 'Working days per week', 5, '1'], ['bill', 'Share of working days you bill %', 70, '1'], ['hpd', 'Hours in a billable day', 8, '1']],
    compute: `var rev=(v.goal+v.exp)/(1-Math.min(v.tax,90)/100),days=Math.max(52-v.off,0)*v.dpw*v.bill/100,dr=days?rev/days:0;
return [['Revenue you need to invoice per year',m(rev)],['Billable days per year',days.toFixed(0)],['Day rate',m(dr),1],['Equivalent hourly rate',m(v.hpd?dr/v.hpd:0),1],['Revenue per month (average)',m(rev/12)]];`,
    cta: ['Turn your day rate into project quotes', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How do I calculate a freelance day rate?', 'Add your take-home goal and business expenses, gross it up for tax, then divide by the days you can realistically bill. For example, 60,000 + 6,000 = 66,000; at a 25% set-aside that is 88,000 of revenue. With 46 working weeks x 5 days x 70% billable = 161 days, the day rate is about 546.58.'],
      ['Why not just divide by every working day?', 'Not every working day is billable: admin, sales, learning and gaps between clients take time. Using a billable share such as 60-80% (your own figure may differ) stops you underpricing. The tax set-aside here is only a placeholder, so confirm your real rate with a tax professional.']],
  },
  {
    slug: 'scope-creep-cost-calculator', name: 'Scope creep cost calculator',
    title: 'Scope Creep Cost Calculator: Your Real Hourly Rate | Free',
    description: 'Free scope creep cost calculator for fixed-price freelance projects. Enter the price, estimated hours and actual hours to see your real hourly rate and the unpaid work.',
    h1: 'Scope Creep Cost Calculator', intro: 'On a fixed-price project every extra hour comes out of your pay. Enter the agreed price, the hours you estimated and the hours you actually worked to see your effective hourly rate and the value of the unpaid overrun.',
    fields: [['price', 'Fixed project price', 3000, '1'], ['est', 'Hours you estimated', 30, '0.5'], ['act', 'Hours you actually worked', 42, '0.5'], ['rate', 'Your target hourly rate', 100, '1']],
    compute: `var over=Math.max(v.act-v.est,0),pct=v.est?over/v.est*100:0,eff=v.act?v.price/v.act:0,planned=v.est?v.price/v.est:0,unpaid=over*v.rate,need=v.act*v.rate;
return [['Planned hourly rate (price / estimated hours)',m(planned)],['Effective hourly rate (price / actual hours)',m(eff),1],['Overrun',over.toFixed(1)+' h ('+pct.toFixed(0)+'%)'],['Unpaid overrun at your target rate',m(unpaid),1],['Price that would have matched your target rate',m(need)]];`,
    cta: ['Price the next project so the hours are covered', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How do I calculate the cost of scope creep?', 'Divide the fixed price by the hours you really worked to get your effective rate, and multiply the overrun hours by your target rate for the unpaid value. For example, a 3,000 project estimated at 30 hours but taking 42 pays 71.43 per hour instead of 100, and the 12 extra hours are worth 1,200 at a 100 rate.'],
      ['How can I stop scope creep on fixed-price work?', 'Common practice is to list deliverables and a limited number of revision rounds in writing, and to quote changes outside that list as separate paid change requests. Some freelancers also add a contingency to the estimate; sources suggest figures from roughly 10% to 30%, but the right amount depends on the project and client.']],
  },
  {
    slug: 'effective-hourly-rate-calculator', name: 'Effective hourly rate calculator',
    title: 'Effective Hourly Rate Calculator for Freelancers | Free',
    description: 'Free effective hourly rate calculator for freelancers. Enter monthly revenue, costs, billable hours and unpaid admin hours to see what you really earn per hour.',
    h1: 'Effective Hourly Rate Calculator', intro: 'Your invoice rate is not what you earn per hour. Enter a month of revenue, business costs, billable hours and the unpaid hours (admin, sales, revisions) to see your effective hourly rate and how much of your time is billable.',
    fields: [['rev', 'Revenue invoiced this month', 6000, '50'], ['cost', 'Business costs this month (software, fees, gear)', 600, '10'], ['bh', 'Billable hours worked', 90, '0.5'], ['nh', 'Unpaid hours (admin, sales, revisions, learning)', 40, '0.5']],
    compute: `var net=v.rev-v.cost,tot=v.bh+v.nh,eff=tot?net/tot:0,bill=v.bh?v.rev/v.bh:0,util=tot?v.bh/tot*100:0;
return [['Revenue after business costs',m(net)],['Total hours worked',tot.toFixed(1)+' h'],['Effective hourly rate (after costs, all hours)',m(eff),1],['Average rate on billable hours only',m(bill)],['Billable share of your time',util.toFixed(0)+'%']];`,
    cta: ['Turn your real hours into a better price', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How do I calculate my effective hourly rate as a freelancer?', 'Subtract business costs from revenue, then divide by every hour you worked, billable or not. For example, 6,000 revenue minus 600 costs is 5,400; with 90 billable and 40 unpaid hours that is 130 hours, so the effective rate is about 41.54 per hour, even though revenue per billable hour is 66.67.'],
      ['Should I include tax in the calculation?', 'This calculator stops before income tax so you can compare it with your target rate. Tax rules differ by country and situation, so check local rules or ask a tax professional before treating the result as take-home pay. Time-tracking tools and your own logs give better inputs than guesses.']],
  },
  {
    slug: 'salary-to-freelance-rate-calculator', name: 'Salary to freelance rate calculator',
    title: 'Salary to Freelance Rate Calculator: Hourly & Day Rate | Free',
    description: 'Free salary to freelance rate calculator. Turn a job salary into the hourly and day rate you need as a freelancer, including benefits, payroll taxes, costs and unpaid time.',
    h1: 'Salary to Freelance Rate Calculator', intro: 'Moving from a job to freelancing? Enter your salary and the extras an employer used to cover (benefits, payroll taxes, paid leave) to see the hourly and day rate that replaces it, and how many times your old hourly pay that is.',
    fields: [['sal', 'Current or target yearly salary', 70000, '1000'], ['ben', 'Benefits you must now replace, % of salary (health, retirement, etc.)', 20, '1'], ['ptax', 'Employer-side payroll or self-employment tax you now cover, % of salary', 7.65, '0.05'],
      ['costs', 'Business costs per year (software, gear, insurance)', 4000, '100'], ['weeks', 'Weeks off per year (holiday, sick)', 6, '1'], ['hours', 'Hours worked per week', 40, '1'], ['bill', 'Billable share of your hours %', 65, '1']],
    compute: `var need=v.sal*(1+(v.ben+v.ptax)/100)+v.costs,hrs=(52-v.weeks)*v.hours*v.bill/100,h=hrs?need/hrs:0,old=v.hours?v.sal/(52*v.hours):0;
return [['Revenue needed per year',m(need)],['Billable hours per year',hrs.toFixed(0)],['Freelance hourly rate',m(h),1],['Day rate (8h)',m(h*8)],['Your salary as an hourly wage',m(old)],['Freelance rate vs salary hourly',old?(h/old).toFixed(2)+'x':'n/a']];`,
    cta: ['Check your new rate against real projects', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How do I convert a salary to a freelance hourly rate?', 'Add the cost of what an employer used to cover (benefits, payroll taxes) and your business costs to the salary, then divide by the hours you can actually bill. For example, 70,000 x (1 + 20% + 7.65%) = 89,355; plus 4,000 of costs is 93,355. With 46 weeks x 40 hours x 65% billable = 1,196 hours, the rate is about 78.06 per hour, around 2.3 times a 33.65 salary hourly wage (70,000 / 2,080).'],
      ['Are the benefit and tax percentages realistic?', 'They are placeholders, not statistics. Benefit value, payroll tax and income tax differ by country, employer and personal situation, and the tax portion here is not income tax. Check local rules or ask a tax professional, and replace the defaults with your own figures.']],
  },
  {
    slug: 'uk-late-payment-interest-calculator', name: 'UK late payment interest calculator',
    title: 'UK Late Payment Interest Calculator: Statutory 8% + Base Rate | Free',
    description: 'Free UK late payment interest calculator for business invoices. Enter the invoice, days overdue and the Bank of England base rate to estimate statutory interest and the fixed recovery sum.',
    h1: 'UK Late Payment Interest Calculator', intro: 'Business-to-business invoices in the UK can carry statutory late payment interest of 8% above the Bank of England base rate, plus a fixed recovery sum. Enter your invoice, the days overdue and the base rate to estimate what you could claim.',
    fields: [['amt', 'Overdue invoice amount (£)', 2000, '1'], ['base', 'Bank of England base rate % (use the rate gov.uk says applies)', 4, '0.05'], ['days', 'Days overdue', 45, '1'], ['fixed', 'Fixed debt recovery sum (£, check the gov.uk table for your invoice size)', 70, '10']],
    compute: `var r=8+v.base,i=v.amt*r/100*v.days/365,d=v.amt*r/100/365;
return [['Statutory interest rate (8% + base rate)',r.toFixed(2)+'%'],['Interest accrued so far',m(i),1],['Interest per extra day',m(d)],['Fixed recovery sum',m(v.fixed)],['Estimated total you could claim (invoice + interest + fixed sum)',m(v.amt+i+v.fixed),1]];`,
    cta: ['Spot overdue invoices before they get old', 'The Freelancer Invoice & Bookkeeping Kit spreadsheet has an invoice log with overdue alerts, expenses and mileage, a monthly profit dashboard and a tax set-aside. Excel + Google Sheets.', 'Get it ($12)', 'https://ziroflux4.gumroad.com/l/freelancer-kit'],
    faq: [['How is UK late payment interest calculated?', 'Under the Late Payment of Commercial Debts rules, interest on a late business-to-business invoice is simple interest at 8% above the Bank of England base rate. For example, on 2,000 pounds at a 4% base rate the rate is 12%, so 45 days overdue is 2,000 x 12% x 45 / 365 = about 29.59 pounds, roughly 0.66 pounds a day.'],
      ['Which base rate and fixed sum should I use?', 'The base rate that applies is generally the one in force at a set reference date, so check the current gov.uk guidance rather than relying on this default. The fixed recovery sum depends on the size of the debt; the 70 pound default here is only a placeholder, so look up the gov.uk table. Rules differ for consumers, public bodies and other countries, and contract terms can change things, so check gov.uk or ask a professional before claiming.']],
  },
  {
    slug: 'early-payment-discount-calculator', name: 'Early payment discount calculator',
    title: 'Early Payment Discount Calculator: 2/10 Net 30 Cost | Free',
    description: 'Free early payment discount calculator for invoices. Enter terms like 2/10 net 30 to see the discount you give away, the annualized cost and whether it beats your own financing cost.',
    h1: 'Early Payment Discount Calculator', intro: 'Thinking of offering terms like 2/10 net 30 on your invoices? Enter the invoice, the discount and the days to see what the discount really costs you per year, and compare it with what it would cost you to borrow instead.',
    fields: [['amt', 'Invoice amount', 1000, '10'], ['disc', 'Early payment discount %', 2, '0.1'], ['dd', 'Discount applies if paid within (days)', 10, '1'], ['net', 'Full payment due in (days)', 30, '1'], ['rate', 'Your yearly cost of borrowing or the return you could earn on cash %', 12, '0.5']],
    compute: `var d=v.amt*v.disc/100,paid=v.amt-d,span=v.net-v.dd,ann=(span>0&&v.disc<100)?v.disc/(100-v.disc)*365/span*100:0,save=span>0?paid*v.rate/100*span/365:0,diff=save-d;
return [['Discount you give away',m(d)],['You receive if the client pays early',m(paid)],['Annualized cost of the discount (simple, 365-day year)',ann.toFixed(2)+'%',1],['Interest you would pay to wait '+Math.max(0,span)+' more days',m(save)],[diff>=0?'Net gain from offering the discount':'Net cost of offering the discount',m(Math.abs(diff)),1],['Verdict',ann>v.rate?'Costs more than your money does':'Cheaper than your money']];`,
    cta: ['Spot overdue invoices before they get old', 'The Freelancer Invoice & Bookkeeping Kit spreadsheet has an invoice log with overdue alerts, expenses and mileage, a monthly profit dashboard and a tax set-aside. Excel + Google Sheets.', 'Get it ($12)', 'https://ziroflux4.gumroad.com/l/freelancer-kit'],
    faq: [['How do I calculate the cost of a 2/10 net 30 early payment discount?', 'Divide the discount by what you still receive (2 / 98), then multiply by 365 divided by the days you are speeding up payment (30 - 10 = 20). That is 2/98 x 365/20, about 37.24% a year. Some textbooks use a 360-day year, which gives a slightly lower figure, and compounding raises it.'],
      ['Is offering an early payment discount worth it?', 'It depends on what your own money costs. If you would otherwise borrow at a rate below the annualized cost, the discount costs more than it saves; if cash is tight and financing is expensive, it can help. For example, on 1,000 at a 12% cost of money, 2/10 net 30 gives away 20 to save about 6.44 of interest. Smaller discounts such as 1% are often tried first. Check your contract and local rules, and treat this as an estimate, not financial advice.']],
  },
  {
    slug: 'how-many-clients-do-i-need-calculator', name: 'How many clients do I need calculator',
    title: 'How Many Clients Do I Need? Freelance Client Goal Calculator | Free',
    description: 'Free calculator: enter your income goal, costs, tax, average revenue per client and proposal win rate to see how many clients and proposals you need per year.',
    h1: 'How Many Clients Do I Need? Calculator', intro: 'Turn an income goal into a client target. Enter the take-home pay you want, your costs and tax, what an average client pays you per year and how often your proposals win, and see how many clients and proposals that takes.',
    fields: [['income', 'Take-home pay you want per year', 80000, '1000'], ['costs', 'Business costs per year', 6000, '100'], ['tax', 'Tax rate % (placeholder, check your own)', 25, '1'], ['avg', 'Average revenue per client per year', 8000, '100'], ['win', 'Share of proposals you win %', 25, '1']],
    compute: `var gross=(v.income+v.costs)/Math.max(.01,1-v.tax/100),raw=v.avg>0?gross/v.avg:0,n=Math.ceil(raw-1e-9),p=v.win>0?n/(v.win/100):0;
return [['Revenue you need per year',m(gross)],['Clients needed (exact)',raw.toFixed(2)],['Clients needed (rounded up)',String(n),1],['Revenue per month',m(gross/12)],['Proposals to send per year at your win rate',Math.ceil(p-1e-9)+'',1],['Proposals per month',(p/12).toFixed(1)]];`,
    cta: ['Keep your lead pipeline and clients organized', 'The Freelance Client Tracker & Onboarding System spreadsheet has a lead pipeline with follow-up reminders, a 9-step onboarding checklist and project deadlines. Excel + Google Sheets.', 'Get it ($12)', 'https://ziroflux4.gumroad.com/l/client-tracker'],
    faq: [['How many clients do I need to hit my income goal?', 'Add your desired take-home pay to your business costs, gross it up for tax, then divide by what an average client pays you per year and round up. For example, (80,000 + 6,000) / (1 - 25%) = about 114,667 of revenue; at 8,000 per client that is 14.33, so plan for 15 clients.'],
      ['How many proposals do I need to send?', 'Divide the clients you need by your win rate. At a 25% win rate, 15 clients means about 60 proposals a year, roughly 5 a month. The 25% default is a placeholder, not a benchmark; track your own results, since win rates vary widely by niche and lead source. Also plan for clients who leave, so aim a little above the number shown. Tax is an estimate only; check local rules.']],
  },
  {
    slug: 'price-per-square-foot-calculator', name: 'Price per square foot calculator',
    title: 'Price Per Square Foot Calculator for Service Quotes | Free',
    description: 'Free price per square foot calculator for pressure washing, painting, flooring and cleaning quotes. Enter size, rate, materials and a minimum charge to get a quote and your effective hourly pay.',
    h1: 'Price Per Square Foot Calculator', intro: 'Quote area-based jobs such as pressure washing, painting, flooring or cleaning. Enter the length and width, your rate per square foot, materials, a minimum charge and your time estimate to see the quote and what you earn per hour.',
    fields: [['len', 'Length (ft)', 30, '1'], ['wid', 'Width (ft)', 20, '1'], ['rate', 'Your rate per square foot', 0.25, '0.01'], ['mat', 'Materials and supplies for the job', 15, '1'], ['min', 'Minimum charge for any job (labor)', 100, '10'], ['hrs', 'Hours you expect the job to take', 3, '0.5']],
    compute: `var area=v.len*v.wid,base=area*v.rate,labor=Math.max(base,v.min),total=labor+v.mat,eff=v.hrs>0?labor/v.hrs:0;
return [['Area (sq ft)',area.toFixed(0)],['Labor at your rate per sq ft',m(base)],['Labor charged (minimum applied)',m(labor)],['Materials',m(v.mat)],['Quote total',m(total),1],['Labor pay per hour',m(eff)]];`,
    cta: ['Price jobs with your real numbers', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How do I calculate a price per square foot quote?', 'Multiply length by width to get the area, multiply the area by your rate per square foot, then add materials. For example, a 30 x 20 ft driveway is 600 sq ft; at 0.25 per sq ft that is 150 of labor, plus 15 of materials, so 165 in total.'],
      ['Why add a minimum charge?', 'Small jobs still cost you travel, setup and cleanup time, so a per-square-foot rate alone can leave you underpaid. A minimum charge covers that. The default numbers here are placeholders, not market rates; rates vary by region, surface and condition, so check your own costs and local prices.']],
  },
  {
    slug: 'freelance-emergency-fund-calculator', name: 'Freelance emergency fund calculator',
    title: 'Freelance Emergency Fund Calculator: How Much to Save | Free',
    description: 'Free emergency fund calculator for freelancers. Enter your monthly essential costs, target months and current savings to see your target, your runway and how long it takes to get there.',
    h1: 'Freelance Emergency Fund Calculator', intro: 'Income that swings from month to month needs a bigger cushion. Enter your essential personal and business costs, how many months of cover you want, what you have saved and what you can add each month, and see your target, your current runway and how long it takes to close the gap.',
    fields: [['pers', 'Essential personal costs per month (rent, food, insurance)', 3000, '50'], ['biz', 'Essential business costs per month (software, insurance, fees)', 500, '50'], ['months', 'Months of cover you want', 6, '1'], ['have', 'Savings you already have set aside', 5000, '100'], ['add', 'Amount you can add each month', 800, '50']],
    compute: `var ess=v.pers+v.biz,target=ess*v.months,gap=Math.max(0,target-v.have),run=ess>0?v.have/ess:0,mo=gap===0?0:(v.add>0?Math.ceil(gap/v.add-1e-9):-1);
return [['Essential costs per month',m(ess)],['Target fund',m(target),1],['Current runway (months)',run.toFixed(1)],['Still to save',m(gap)],['Months to reach the target',mo<0?'Add a monthly amount above 0':String(mo),1]];`,
    cta: ['Plan cash flow month by month', 'The Small Business Budget & Cash-Flow Planner spreadsheet has a 12-month budget by category, budget vs actual every month and low-cash alerts. Excel + Google Sheets.', 'Get it ($12)', 'https://ziroflux4.gumroad.com/l/budget-planner'],
    faq: [['How much should a freelancer keep in an emergency fund?', 'Many personal finance sources suggest 3 to 6 months of essential expenses, and some freelancer-focused sources suggest 6 to 12 months because income is less predictable. Add your essential personal and business costs, then multiply by the months you want. For example, (3,000 + 500) x 6 = 21,000.'],
      ['How long will it take to build the fund?', 'Subtract what you have saved from the target, then divide by what you can add each month. With 5,000 saved against 21,000, the gap is 16,000; at 800 a month that is 20 months. Months of cover are a rule of thumb, not a rule, so adjust for other earners, insurance and how steady your clients are. Set tax money aside separately; this is general information, not financial advice.']],
  },
  {
    slug: 'late-paying-client-cost-calculator', name: 'Late-paying client cost calculator',
    title: 'Late-Paying Client Cost Calculator: What Slow Payers Cost You | Free',
    description: 'Free calculator for freelancers: enter an invoice amount, days late, your cost of money and time spent chasing to see what a late-paying client really costs you per invoice and per year.',
    h1: 'Late-Paying Client Cost Calculator', intro: 'A late invoice costs more than the wait. Enter the invoice amount, how many days late it usually arrives, what your cash is worth to you and how long you spend chasing, and see the real cost per invoice and per year.',
    fields: [['amt', 'Invoice amount', 2000, '50'], ['days', 'Days late on average', 30, '1'], ['rate', 'Your cost of money % per year (what borrowing or lost interest costs you)', 12, '1'], ['hrs', 'Hours you spend chasing each late invoice', 2, '0.5'], ['hr', 'Your hourly rate', 50, '5'], ['n', 'Late invoices per year', 6, '1']],
    compute: `var fin=v.amt*v.rate/100*v.days/365,chase=v.hrs*v.hr,per=fin+chase,yr=per*v.n,pct=v.amt>0?per/v.amt*100:0;
return [['Financing cost of the delay',m(fin)],['Value of your chasing time',m(chase)],['Cost per late invoice',m(per),1],['Cost per year',m(yr),1],['Cost as % of the invoice',pct.toFixed(2)+'%']];`,
    cta: ['Spot overdue invoices before they get old', 'The Freelancer Invoice & Bookkeeping Kit spreadsheet has an invoice log with overdue alerts, expenses and mileage, a monthly profit dashboard and a tax set-aside. Excel + Google Sheets.', 'Get it ($12)', 'https://ziroflux4.gumroad.com/l/freelancer-kit'],
    faq: [['How do I calculate what a late-paying client costs me?', 'Add two things: the financing cost of waiting (invoice amount x your yearly cost of money x days late / 365) and the value of the time you spend chasing (hours x your hourly rate). For example, 2,000 at 12% for 30 days is about 19.73, plus 2 hours at 50 is 100, so about 119.73 per late invoice, or about 718.36 a year at 6 late invoices.'],
      ['Is it worth charging late fees or asking for a deposit?', 'If slow payers cost you around 6% of each invoice in this example, shorter terms, a deposit or a late fee can be easier to justify. The 12% cost of money and the 2 hours of chasing are placeholders, not benchmarks; use your own figures. Late fees and interest are governed by local rules and your contract, so check them before you add one.']],
  },
  {
    slug: 'freelance-project-profitability-calculator', name: 'Freelance project profitability calculator',
    title: 'Freelance Project Profitability Calculator: Was It Worth It? | Free',
    description: 'Free project profit calculator for freelancers: enter what you were paid, all hours worked including calls and revisions, your target rate and expenses to see your real hourly pay and true profit.',
    h1: 'Freelance Project Profitability Calculator', intro: 'Was that project actually worth it? Enter what the client paid, every hour you spent (calls, revisions and admin too), the hourly rate you aim for and any direct expenses, and see your real hourly pay, your true profit after paying yourself and the fee you would have needed.',
    fields: [['rev', 'Project fee you were paid', 1500, '50'], ['hrs', 'Total hours you spent (include calls, revisions, admin)', 50, '1'], ['rate', 'Your target hourly rate', 40, '1'], ['exp', 'Direct expenses (stock, software, contractors)', 100, '10']],
    compute: `var earn=v.rev-v.exp,eff=v.hrs>0?earn/v.hrs:0,tv=v.hrs*v.rate,tp=earn-tv,mg=v.rev>0?tp/v.rev*100:0,be=tv+v.exp;
return [['Left after expenses',m(earn)],['Your real hourly pay',m(eff),1],['Time valued at your target rate',m(tv)],[tp>=0?'True profit after paying yourself':'Shortfall against your target rate',m(Math.abs(tp)),1],['True margin on the fee',mg.toFixed(2)+'%'],['Fee you needed to hit your target',m(be)]];`,
    cta: ['Price jobs with your real numbers', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How do I calculate whether a freelance project was profitable?', 'Subtract direct expenses from the fee, divide by every hour you spent to get your real hourly pay, then compare it with the rate you aim for. For example, a 1,500 fee with 100 of expenses leaves 1,400; over 50 hours that is 28 an hour. At a 40 target the time is worth 2,000, so the project is 600 short, and you would have needed a fee of 2,100.'],
      ['Which hours should I count?', 'Count everything the project took: calls, emails, revisions, invoicing and admin, not only the hours you could bill. Unbilled time is the usual reason a project that looked fine on paper pays less than expected. The 40 target rate here is a placeholder; use your own. This ignores tax and overhead, so treat it as a rough check rather than accounting or financial advice.']],
  },
  {
    slug: 'hourly-to-annual-income-calculator', name: 'Freelance hourly to annual income calculator',
    title: 'Hourly to Annual Income Calculator for Freelancers | Free',
    description: 'Free hourly rate to yearly income calculator for freelancers. Enter your rate, billable hours per week and weeks off to see yearly billings, estimated take-home and how far it is from a 2,080-hour job.',
    h1: 'Freelance Hourly to Annual Income Calculator', intro: 'Most hourly-to-salary tools assume 2,080 paid hours a year. Freelancers rarely bill that much. Enter your rate, the hours you actually bill each week, your weeks off, costs and a tax placeholder to see a more realistic yearly income.',
    fields: [['rate', 'Your hourly rate', 50, '1'], ['hrs', 'Billable hours per week (not total hours worked)', 25, '1'], ['off', 'Weeks off per year (holiday, sick, gaps between clients)', 6, '1'], ['costs', 'Business costs per year', 4000, '100'], ['tax', 'Tax rate % (placeholder, check your own)', 25, '1']],
    compute: `var wk=Math.max(0,52-v.off),bh=wk*v.hrs,gross=bh*v.rate,naive=v.rate*2080,net=gross-v.costs,tk=net*(1-v.tax/100);
return [['Billable hours per year',bh.toFixed(0)],['Yearly billings',m(gross),1],['If you billed 2,080 hours instead',m(naive)],['Gap versus a 2,080-hour baseline',m(naive-gross)],['Left after business costs',m(net)],['Estimated take-home after tax',m(tk),1],['Estimated take-home per month',m(tk/12)]];`,
    cta: ['Check your rate against real projects', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How do I convert an hourly rate to a yearly income as a freelancer?', 'Multiply your rate by the billable hours you expect per week and by the weeks you actually work. For example, 50 per hour x 25 billable hours x 46 weeks (52 minus 6 weeks off) = 57,500 in yearly billings. Subtract business costs and set money aside for tax to estimate take-home pay.'],
      ['Why not just use 2,080 hours?', 'Two thousand and eighty is 40 hours x 52 weeks, the usual paid-employee baseline. A freelancer also spends time on sales, admin, invoicing and gaps between projects, so billable hours are often well below that. At 50 per hour, 2,080 hours would be 104,000, versus 57,500 in the example above. The 25 hours, 6 weeks off and 25% tax are placeholders, not benchmarks; track your own numbers and check local tax rules. This is a rough estimate, not tax or financial advice.']],
  },
  {
    slug: 'proposal-win-rate-cost-per-win-calculator', name: 'Proposal win rate and cost per win calculator',
    title: 'Proposal Win Rate & Cost Per Win Calculator for Freelancers | Free',
    description: 'Free freelance proposal calculator. Enter proposals sent, projects won, time per proposal, your rate and average fee to see your win rate, cost per client won and break-even win rate.',
    h1: 'Proposal Win Rate and Cost Per Win Calculator', intro: 'Pitching is unpaid work. Enter how many proposals you sent, how many you won, the time each one takes and what a project pays to see your win rate, what each new client costs you and the win rate you need to break even.',
    fields: [['sent', 'Proposals sent', 20, '1'], ['won', 'Projects won from them', 3, '1'], ['hrs', 'Hours spent per proposal (writing, calls, follow-up)', 1.5, '0.25'], ['rate', 'Your hourly rate (value of your time)', 40, '1'], ['cost', 'Direct cost per proposal (platform credits, ads, tools)', 1, '0.5'], ['fee', 'Average fee per project won', 2500, '100']],
    compute: `var pc=v.hrs*v.rate+v.cost,total=v.sent*pc,wr=v.sent>0?v.won/v.sent*100:0,cpw=v.won>0?total/v.won:0,rev=v.won*v.fee,be=v.fee>0?pc/v.fee*100:0;
return [['Win rate',wr.toFixed(1)+'%',1],['Proposals per win',v.won>0?(v.sent/v.won).toFixed(1):'n/a'],['Cost of one proposal (time + direct)',m(pc)],['Total spent on proposals',m(total)],['Cost per client won',v.won>0?m(cpw):'n/a',1],['Revenue from wins',m(rev)],['Pitching cost as share of revenue',rev>0?(total/rev*100).toFixed(1)+'%':'n/a'],['Break-even win rate',be.toFixed(2)+'%']];`,
    cta: ['Keep your lead pipeline and clients organized', 'The Freelance Client Tracker & Onboarding System spreadsheet has a lead pipeline with follow-up reminders, a 9-step onboarding checklist and project deadlines. Excel + Google Sheets.', 'Get it ($12)', 'https://ziroflux4.gumroad.com/l/client-tracker'],
    faq: [['How do I calculate my freelance proposal win rate?', 'Divide the projects you won by the proposals you sent. For example, 3 wins from 20 proposals is a 15% win rate, or about 6.7 proposals per client. Use a long enough window (a few months) so one lucky or unlucky week does not distort it, and count only proposals you actually sent.'],
      ['What does a client cost me to win?', 'Add up the time and direct costs of every proposal, then divide by the wins. With 1.5 hours at 40 per hour plus 1 of direct cost, one proposal costs 61; 20 proposals cost 1,220, so each of the 3 wins cost about 406.67. Your break-even win rate is the cost of one proposal divided by the average fee: 61 / 2,500 = 2.44%. The inputs are placeholders, not benchmarks; typical win rates vary widely by niche and lead source. This is a rough estimate, not financial advice.']],
  },
  {
    slug: 'client-concentration-risk-calculator', name: 'Client concentration risk calculator',
    title: 'Client Concentration Risk Calculator for Freelancers | Free',
    description: 'Free calculator for freelancers: enter income from your biggest client and from everyone else, your monthly costs and savings to see your client concentration, the monthly gap if that client leaves and how many months your savings last.',
    h1: 'Client Concentration Risk Calculator', intro: 'What happens to your income if your biggest client leaves? Enter what your top client pays each month, what all other clients pay, your monthly costs and your savings to see your concentration, the monthly gap and how long your savings would last.',
    fields: [['top', 'Monthly income from your biggest client', 3000, '100'], ['rest', 'Monthly income from all other clients', 5000, '100'], ['exp', 'Monthly costs you must cover (business + personal)', 6000, '100'], ['sav', 'Savings you could draw on', 9000, '500']],
    compute: `var tot=v.top+v.rest,sh=tot>0?v.top/tot*100:0,gap=v.exp-v.rest,runway=gap>0?v.sav/gap:0;
return [['Total monthly income',m(tot)],['Share from your biggest client',sh.toFixed(1)+'%',1],['Monthly income if that client leaves',m(v.rest)],[gap>0?'Monthly shortfall against your costs':'Monthly surplus against your costs',m(Math.abs(gap)),1],['Months your savings would last',gap>0?(v.sav>0?runway.toFixed(1):'0'):'Costs still covered',1],['New income needed to replace them',m(v.top)]];`,
    cta: ['Keep a lead pipeline so one client is never your whole business', 'The Freelance Client Tracker & Onboarding System spreadsheet has a lead pipeline with follow-up reminders, a 9-step onboarding checklist and project deadlines. Excel + Google Sheets.', 'Get it ($12)', 'https://ziroflux4.gumroad.com/l/client-tracker'],
    faq: [['How do I calculate client concentration?', 'Divide the income from one client by your total income over the same period, then multiply by 100. For example, 3,000 from your biggest client out of 8,000 total a month is 37.5%. Sources disagree on what is too high (cutoffs from 10% to 50% are quoted), so treat any single number as a rough guide and watch whether your share trends up over time.'],
      ['What if my biggest client leaves?', 'Your income falls to what the other clients pay. In the example that is 5,000 against 6,000 of monthly costs, a 1,000 shortfall, so 9,000 of savings would last about 9 months. The figures are placeholders; use your own, and remember that tax and irregular costs can change the picture. This is a rough estimate, not financial advice.']],
  },
  {
    slug: 'freelance-utilization-rate-calculator', name: 'Freelance utilization rate calculator',
    title: 'Freelance Utilization Rate Calculator (Billable Hours %) | Free',
    description: 'Free utilization rate calculator for freelancers. Enter hours worked, billable hours, your rate and a weekly income goal to see your billable percentage, effective hourly rate and the rate or hours you need.',
    h1: 'Freelance Utilization Rate Calculator', intro: 'Utilization rate is the share of your working time that you can bill. Enter the hours you work in a week, the hours you bill, your rate and a weekly income goal to see your utilization, what an hour of work really earns and what it would take to reach your goal.',
    fields: [['worked', 'Total hours worked per week (billable + admin, sales, learning)', 40, '1'], ['bill', 'Billable hours per week', 26, '1'], ['rate', 'Your hourly rate', 60, '1'], ['goal', 'Weekly income goal (before costs and tax)', 2000, '50']],
    compute: `var u=v.worked>0?v.bill/v.worked*100:0,rev=v.bill*v.rate,eff=v.worked>0?rev/v.worked:0,need=v.bill>0?v.goal/v.bill:0,hrs=v.rate>0?v.goal/v.rate:0,uneed=v.worked>0?hrs/v.worked*100:0;
return [['Utilization rate',u.toFixed(1)+'%',1],['Non-billable hours per week',Math.max(0,v.worked-v.bill).toFixed(1)],['Weekly billings',m(rev)],['Effective hourly rate (billings / all hours worked)',m(eff),1],['Rate needed to hit your goal at this utilization',v.bill>0?m(need):'n/a'],['Billable hours needed at your current rate',v.rate>0?hrs.toFixed(1):'n/a'],['Utilization needed at your current rate',v.rate>0&&v.worked>0?uneed.toFixed(1)+'%':'n/a']];`,
    cta: ['Price your time so unbilled hours are covered', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How do I calculate my utilization rate as a freelancer?', 'Divide your billable hours by the total hours you worked, then multiply by 100. Some sources divide by planned or available hours instead, so pick one and stay consistent. For example, 26 billable hours in a 40-hour week is 65%. Track admin, sales and learning too, otherwise the figure looks better than it is.'],
      ['What is a good utilization rate for a freelancer?', 'Sources disagree: agency-style benchmarks are often quoted at 70-80%, while solo-specific guides put realistic figures lower, around 55-75%. Most are from software vendors, so treat them as rough guides, not targets. A very high figure can also mean sales, admin and rest are being squeezed. As an example, 26 billable hours at 60 per hour is 1,560 for a 40-hour week, an effective 39 per hour; to reach a 2,000 weekly goal at that utilization you would need about 76.92 per hour. The inputs are placeholders; use your own. This is a rough estimate, not financial advice.']],
  },
  {
    slug: 'invoice-payment-delay-cash-flow-calculator', name: 'Invoice payment delay cash flow calculator',
    title: 'Invoice Payment Delay Cash Flow Calculator (Net 30 Gap) | Free',
    description: 'Free calculator for freelancers and small businesses: enter your monthly invoicing, payment terms and the days clients really take to pay to see how much cash is tied up in unpaid invoices and how many days of costs you must float.',
    h1: 'Invoice Payment Delay Cash Flow Calculator', intro: 'Net 30 on the invoice does not always mean cash in 30 days. Enter what you invoice each month, your payment terms, how long clients actually take to pay and your monthly costs to see how much money sits in unpaid invoices and how much extra cash you have to float.',
    fields: [['bill', 'Invoiced per month', 6000, '100'], ['terms', 'Payment terms on your invoices (days)', 30, '1'], ['actual', 'Average days clients really take to pay', 45, '1'], ['exp', 'Monthly costs you must cover', 4000, '100']],
    compute: `var d=v.bill/30,out=d*v.actual,plan=d*v.terms,extra=out-plan,delay=v.actual-v.terms,cd=v.exp/30,days=cd>0?extra/cd:0;
return [['Average amount sitting in unpaid invoices',m(out),1],['Amount if clients paid exactly on terms',m(plan)],['Extra cash tied up by late payment',m(extra),1],['Average delay beyond terms (days)',delay.toFixed(0)],['Days of your costs that extra cash equals',cd>0?days.toFixed(1):'n/a',1],['Unpaid invoices as months of costs',v.exp>0?(out/v.exp).toFixed(2):'n/a']];`,
    cta: ['Plan cash flow month by month', 'The Small Business Budget & Cash-Flow Planner spreadsheet has a 12-month budget by category, budget vs actual every month and low-cash alerts. Excel + Google Sheets.', 'Get it ($12)', 'https://ziroflux4.gumroad.com/l/budget-planner'],
    faq: [['How much cash is tied up in unpaid invoices?', 'As a rough steady-state estimate, divide monthly invoicing by 30 to get a daily amount, then multiply by the days clients take to pay. For example, 6,000 a month is 200 a day; at 45 days that is about 9,000 outstanding, against 6,000 if everyone paid on 30-day terms, so about 3,000 more is tied up. It assumes steady invoicing and a 30-day month; real months are lumpier.'],
      ['How long do clients really take on Net 30?', 'Vendor blog figures vary, with some reporting averages of roughly 33 to 47 days for Net 30 invoices, but those sources are not neutral and your own clients may differ. Check your own paid invoices and enter your real average. With costs of 4,000 a month (about 133.33 a day), the extra 3,000 equals roughly 22.5 days of costs. Placeholders only; this is a rough estimate, not financial advice.']],
  },
  {
    slug: 'freelance-rate-increase-calculator', name: 'Freelance rate increase calculator',
    title: 'Freelance Rate Increase Calculator (Break-Even Client Loss) | Free',
    description: 'Free calculator for freelancers: enter your current rate, billable hours and the raise you plan to see your new rate, how much work you can lose before income drops and what a raise is worth if you lose some clients.',
    h1: 'Freelance Rate Increase Calculator', intro: 'Raising your rate can pay off even if you lose some work. Enter your current hourly rate, the billable hours you work in a month, the raise you are considering and the share of hours you expect to lose to see your new rate, the break-even point and your income either way.',
    fields: [['rate', 'Current hourly rate', 60, '1'], ['hrs', 'Billable hours per month at the current rate', 100, '1'], ['raise', 'Planned rate increase (%)', 15, '1'], ['lost', 'Share of hours you expect to lose after the raise (%)', 5, '1']],
    compute: `var nr=v.rate*(1+v.raise/100),be=nr>0?(1-v.rate/nr)*100:0,cur=v.rate*v.hrs,keep=v.hrs*(1-Math.min(v.lost,100)/100),nw=nr*keep,diff=nw-cur,bh=nr>0?cur/nr:0;
return [['New hourly rate',m(nr),1],['Current monthly billings',m(cur)],['Break-even: share of hours you can lose',be.toFixed(1)+'%',1],['Hours per month that give the same income',bh.toFixed(1)],['Monthly billings after the expected loss',m(nw)],[diff>=0?'Monthly gain versus today':'Monthly loss versus today',m(Math.abs(diff)),1],['Hours you would work after the loss',keep.toFixed(1)]];`,
    cta: ['Test a raise before you announce it', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How much work can I lose after a rate increase before I earn less?', 'Your income stays level when the share of hours you lose equals 1 minus the old rate divided by the new rate. For example, going from 60 to 69 per hour (a 15% raise) breaks even at about 13.0% fewer hours: 100 hours at 60 is 6,000, and about 87 hours at 69 is also about 6,000. This assumes your costs do not change and that the lost hours are not replaced by other work.'],
      ['How much should I raise my freelance rate?', 'There is no single right figure. Guides from tool vendors often suggest modest yearly raises (10-15% is commonly quoted) with advance notice for existing clients, and a higher rate for new clients, but your market, niche and costs differ, so check what suits you. With 100 hours a month and a 15% raise, losing 5% of hours still leaves 69 x 95 = 6,555 against 6,000 today, about 555 more. The inputs are placeholders. This is a rough estimate, not financial advice.']],
  },
  {
    slug: 'billable-hours-needed-calculator', name: 'Billable hours needed calculator',
    title: 'Billable Hours Calculator for Freelancers (Hours Needed per Week) | Free',
    description: 'Free billable hours calculator for freelancers: enter your income goal, hourly rate, weeks off and non-billable share to see how many billable hours you need per year and per week, and whether your schedule can deliver them.',
    h1: 'Billable Hours Calculator for Freelancers', intro: 'How many hours do you actually have to bill to hit your income goal? Enter your yearly goal, your hourly rate, the weeks you take off, your usual work week and the share of it that is admin, sales or other unbillable time to see the billable hours you need and whether your calendar can supply them.',
    fields: [['goal', 'Yearly income goal (before costs and tax)', 80000, '1000'], ['rate', 'Your hourly rate', 60, '1'], ['off', 'Weeks off per year (holidays, sick days, slow weeks)', 6, '1'], ['week', 'Hours you work in a typical working week', 40, '1'], ['nb', 'Share of working time that is not billable (%)', 30, '1']],
    compute: `var wk=Math.max(0,52-v.off),need=v.rate>0?v.goal/v.rate:0,perwk=wk>0?need/wk:0,avail=wk*v.week,cap=avail*(1-Math.min(v.nb,100)/100),capInc=cap*v.rate,gap=v.goal-capInc,rn=cap>0?v.goal/cap:0,un=avail>0?need/avail*100:0;
return [['Billable hours needed per year',v.rate>0?need.toFixed(0):'n/a',1],['Billable hours needed per working week',v.rate>0&&wk>0?perwk.toFixed(1):'n/a',1],['Working weeks per year',wk.toFixed(0)],['Billable hours your schedule can supply',cap.toFixed(0)],['Income at that capacity',m(capInc)],[gap>0?'Shortfall versus your goal':'Surplus versus your goal',m(Math.abs(gap)),1],['Rate needed to hit the goal with those hours',cap>0?m(rn):'n/a'],['Utilization needed (billable share of all hours)',avail>0&&v.rate>0?un.toFixed(1)+'%':'n/a']];`,
    cta: ['Turn your hours into a rate that works', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How many billable hours do I need to reach my income goal?', 'Divide your income goal by your hourly rate, then spread the result over the weeks you really work. For example, a goal of 80,000 at 60 per hour needs about 1,333 billable hours a year; with 6 weeks off that is 46 working weeks, or about 29 billable hours a week. Remember the goal here is before business costs and tax, so add those first if you want take-home figures.'],
      ['How many hours can a freelancer realistically bill?', 'It depends on your work and how much admin, sales and learning you do. Sources, mostly freelance tool vendors, often quote non-billable time of roughly 15-40% of the week, so treat any benchmark as a rough guide and track your own hours for a few weeks. As an example, 46 weeks x 40 hours = 1,840 hours; with 30% unbillable, about 1,288 are billable, which at 60 per hour is 77,280, about 2,720 short of an 80,000 goal, or roughly 62.11 per hour to close the gap. The inputs are placeholders. This is a rough estimate, not financial advice.']],
  },
  {
    slug: 'fixed-price-vs-hourly-break-even-calculator', name: 'Fixed price vs hourly break-even calculator',
    title: 'Fixed Price vs Hourly Calculator for Freelancers (Break-Even Hours) | Free',
    description: 'Free calculator for freelancers: enter a fixed project price, your hourly rate, your estimate and the hours the job really takes to see your effective hourly rate, break-even hours and what you gain or lose versus billing hourly.',
    h1: 'Fixed Price vs Hourly Break-Even Calculator', intro: 'Quoting a flat fee is only a good deal if the job stays near your estimate. Enter the fixed price, your normal hourly rate, the hours you estimated and the hours the project actually takes to see your effective rate, the break-even hours and the gap versus billing hourly.',
    fields: [['price', 'Fixed project price', 3200, '10'], ['rate', 'Your normal hourly rate', 80, '1'], ['est', 'Hours you estimated', 36, '1'], ['act', 'Hours the project actually takes (including revisions)', 45, '1']],
    compute: `var be=v.rate>0?v.price/v.rate:0,eff=v.act>0?v.price/v.act:0,hourly=v.act*v.rate,diff=v.price-hourly,buf=v.est>0&&v.rate>0?(be/v.est-1)*100:0,effEst=v.est>0?v.price/v.est:0;
return [['Effective hourly rate on the fixed price',v.act>0?m(eff):'n/a',1],['Break-even hours (hours at which fixed = hourly)',v.rate>0?be.toFixed(1):'n/a',1],['Hours over (+) or under (-) break-even',v.rate>0?(v.act-be).toFixed(1):'n/a'],['What hourly billing would have earned',m(hourly)],[diff>=0?'Fixed price earned more than hourly by':'Fixed price earned less than hourly by',m(Math.abs(diff)),1],['Effective rate if the job matched your estimate',v.est>0?m(effEst):'n/a'],['Cushion built into the price over your estimate',v.est>0&&v.rate>0?buf.toFixed(1)+'%':'n/a']];`,
    cta: ['Quote with a buffer you can defend', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How do I know if a fixed price beats hourly billing?', 'Divide the fixed price by your normal hourly rate to get the break-even hours. If the job takes fewer hours than that, the fixed price earns more than hourly billing; if it takes more, it earns less. For example, a 3,200 fixed price at 80 per hour breaks even at 40 hours. If the project takes 45 hours, hourly billing would have earned 3,600, so the flat fee is about 400 short, an effective rate of about 71.11 per hour.'],
      ['How much buffer should I add to a fixed-price quote?', 'There is no single right figure. Some freelance guides suggest adding a cushion of roughly 10-20% for revisions and surprises, but projects, clients and contracts differ, so base it on your own past overruns and put the scope, revision rounds and change-request terms in writing. In the example, 36 estimated hours at 80 is 2,880, and a 3,200 price is about 11.1% above that. If the job matches your estimate, the effective rate is about 88.89 per hour. The inputs are placeholders. This is a rough estimate, not financial advice.']],
  },
  {
    slug: 'travel-time-mileage-charge-calculator', name: 'Travel time and mileage charge calculator',
    title: 'Travel Time Charge Calculator for Freelancers (Time + Mileage) | Free',
    description: 'Free calculator for freelancers and service pros: enter trips, drive time, miles, your hourly rate and a travel-time rate to see what to charge for travel time and mileage, the cost per trip and how much unbilled travel costs you.',
    h1: 'Travel Time and Mileage Charge Calculator', intro: 'Driving to a client is work time you cannot spend on paid work. Enter how many trips you make, the round-trip drive time and miles, your hourly rate, the share of that rate you charge for travel and your per-mile rate to see the travel line to put on the invoice.',
    fields: [['trips', 'Number of trips', 4, '1'], ['min', 'Round-trip drive time per trip (minutes)', 60, '5'], ['miles', 'Round-trip miles per trip', 30, '1'], ['rate', 'Your hourly rate', 80, '1'], ['pct', 'Travel time charged as % of your hourly rate', 50, '5'], ['pm', 'Mileage charge per mile', 0.7, '0.01'], ['fee', 'Project or service fee before travel', 1200, '10']],
    compute: `var hrs=v.trips*v.min/60,tt=hrs*v.rate*v.pct/100,mi=v.trips*v.miles*v.pm,tot=tt+mi,full=hrs*v.rate,lost=full-tt,pt=v.trips>0?tot/v.trips:0,sh=v.fee>0?tot/v.fee*100:0;
return [['Total travel time (hours)',hrs.toFixed(2)],['Travel time charge',m(tt),1],['Mileage charge',m(mi),1],['Total travel line for the invoice',m(tot),1],['Travel charge per trip',v.trips>0?m(pt):'n/a'],['Travel time at your full hourly rate',m(full)],['Value of time you waive at this travel rate',m(lost)],['Travel as a share of the service fee',v.fee>0?sh.toFixed(1)+'%':'n/a']];`,
    cta: ['Quote jobs with travel built in', 'The Freelance Rate & Pricing Calculator spreadsheet adds a project quote builder, side-by-side scenarios and a raise-your-rates simulator. Excel + Google Sheets.', 'Get it ($7)', 'https://ziroflux4.gumroad.com/l/rate-calculator'],
    faq: [['How much should I charge clients for travel time?', 'There is no single standard. Blog guides from invoicing vendors describe full rate, a reduced rate (often half), a capped number of hours or folding travel into your base fee, so pick one, show it as its own invoice line and agree it in writing before the trip. For example, 4 trips of 60 minutes round trip at 80 per hour and a 50% travel rate is 4 hours x 80 x 0.5 = 160 for time, plus 4 x 30 miles x 0.70 = 84 for mileage, a travel line of 244, or 61 per trip.'],
      ['What per-mile rate should I use?', 'Use a rate you can explain to the client. Many people start from the current IRS standard business mileage rate, which changes and was updated during 2026 (check irs.gov for the figure that applies to your dates), but a rate for your own costs or a flat trip fee also works, and rules differ by country. The 0.70 here is a placeholder. Tax treatment of travel charges can differ, so check local rules. This is a rough estimate, not financial or tax advice.']],
  },
  {
    slug: 'invoice-deposit-balance-due-calculator', name: 'Invoice deposit and balance due calculator',
    title: 'Invoice Balance Due Calculator (Discount, Tax and Deposit) | Free',
    description: 'Free invoice balance due calculator: enter the subtotal, discount, tax rate, reimbursable expenses and deposit percentage to see the invoice total, the deposit to request and the balance due on delivery.',
    h1: 'Invoice Deposit and Balance Due Calculator', intro: 'Need to know what to ask for upfront and what is left to invoice later? Enter the subtotal, any discount, your tax rate, expenses you pass through and the deposit percentage to see the invoice total, the deposit amount and the balance due.',
    fields: [['sub', 'Subtotal (services and products)', 2500, '10'], ['disc', 'Discount (%)', 10, '1'], ['tax', 'Tax rate on the discounted amount (%)', 8, '0.1'], ['exp', 'Reimbursable expenses (not taxed here)', 100, '10'], ['dep', 'Deposit (% of invoice total)', 30, '5']],
    compute: `var d=v.sub*Math.min(v.disc,100)/100,net=v.sub-d,tx=net*v.tax/100,tot=net+tx+v.exp,dp=tot*Math.min(v.dep,100)/100,bal=tot-dp;
return [['Discount amount',m(d)],['Amount after discount',m(net)],['Tax',m(tx)],['Invoice total',m(tot),1],['Deposit to request upfront',m(dp),1],['Balance due on delivery',m(bal),1],['Balance as a share of the total',tot>0?(bal/tot*100).toFixed(1)+'%':'n/a']];`,
    cta: ['Keep every invoice, deposit and balance in one place', 'The Freelancer Invoice & Bookkeeping Kit spreadsheet has an invoice log with overdue alerts, expenses and mileage, a monthly profit dashboard and a tax set-aside. Excel + Google Sheets.', 'Get it ($12)', 'https://ziroflux4.gumroad.com/l/freelancer-kit'],
    faq: [['How do I calculate the balance due on an invoice with a deposit?', 'Work out the total first, then subtract what was already paid. A common order is subtotal, minus discount, plus tax on the discounted amount, plus any pass-through expenses, then minus the deposit. For example, 2,500 less 10% is 2,250; 8% tax adds 180 for 2,430; adding 100 of expenses gives 2,530. A 30% deposit is 759, leaving a balance of 1,771. Tax rules differ by place and by item, so check local rules for what is taxable.'],
      ['How big should a deposit be?', 'There is no standard. Vendor guides often mention figures around 25-50% for larger projects, with the rest due on delivery or at milestones, but your trade, client and contract terms differ, so agree the percentage and due dates in writing before work starts. In the example, the same 2,530 total with a 50% deposit would be 1,265 upfront and 1,265 later. The inputs are placeholders. This is a rough estimate, not financial, tax or legal advice.']],
  },
  {
    slug: 'payment-processing-fee-calculator', name: 'Payment processing fee calculator',
    title: 'Payment Processing Fee Calculator for Invoices (Card, PayPal) | Free',
    description: 'Free calculator for freelancers: enter the invoice amount, your processor percentage and fixed fee to see what the fee costs when you absorb it, and the invoice total to charge if you want to receive the full amount.',
    h1: 'Payment Processing Fee Calculator', intro: 'Card and PayPal payments usually take a percentage plus a fixed fee out of what you receive. Enter the amount you want to receive, your processor percentage and fixed fee per payment to see the fee you absorb today and the invoice total that would cover the fee.',
    fields: [['amt', 'Amount you want to receive (per invoice)', 1000, '10'], ['pct', 'Processor fee (% of payment)', 2.9, '0.01'], ['fix', 'Fixed fee per payment', 0.3, '0.01'], ['n', 'Card payments per year', 24, '1']],
    compute: `var p=Math.min(v.pct,99)/100,fa=v.amt*p+v.fix,na=v.amt-fa,gross=(v.amt+v.fix)/(1-p),gf=gross-v.amt;
return [['Fee if you absorb it on this invoice',m(fa)],['You receive after the fee',m(na),1],['Effective fee rate',v.amt>0?(fa/v.amt*100).toFixed(2)+'%':'n/a'],['Invoice total to receive the full amount',m(gross),1],['Fee line to add to the invoice',m(gf),1],['Fees absorbed per year at this volume',m(fa*v.n)]];`,
    cta: ['Track invoices, fees and what you actually keep', 'The Freelancer Invoice & Bookkeeping Kit spreadsheet has an invoice log with overdue alerts, expenses and mileage, a monthly profit dashboard and a tax set-aside. Excel + Google Sheets.', 'Get it ($12)', 'https://ziroflux4.gumroad.com/l/freelancer-kit'],
    faq: [['How do I calculate the invoice total that covers a card processing fee?', 'Because the percentage is taken from the whole payment, divide rather than multiply: total = (amount you want + fixed fee) / (1 - percentage). For example, to receive 1,000 with a 2.9% + 0.30 fee, the total is 1,000.30 / 0.971 = 1,030.18, so the fee line is about 30.18. Check: 2.9% of 1,030.18 is about 29.88, plus 0.30 is about 30.18, leaving about 1,000.00. The percentages are placeholders; confirm current rates on your processor fee page.'],
      ['Can I pass the processing fee on to my client?', 'Some freelancers add a disclosed fee line, build it into their rates or offer a cheaper bank-transfer option instead. Rules on surcharges differ by country, state and card network, so check local rules and your processor terms, and state the fee in your quote or contract before the invoice is sent. Refunds may not return the original processing fee, depending on the processor. This is a rough estimate, not legal, tax or financial advice.']],
  },
];

function buildCalcs() {
  for (const c of CALCS) {
    const rel = `tools/${c.slug}/`;
    const fields = c.fields.map(([id, label, val, step]) => `<label>${esc(label)}<input data-k="${id}" type="number" inputmode="decimal" min="0" step="${step}" value="${val}"></label>`).join('');
    write(`${rel}index.html`, layout({
      title: c.title, description: c.description, rel,
      jsonld: [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
      body: `<section class="wrap hero"><h1>${esc(c.h1)}</h1><p>${esc(c.intro)} Free, no sign-up.</p></section>
<section class="wrap tool" style="margin:18px auto 40px">
<form class="card" id="calc" onsubmit="return false"><fieldset><legend>Your numbers</legend><div class="grid2">${fields}</div></fieldset></form>
<div class="card" id="out" aria-live="polite"></div>
</section>
<article class="wrap content">
<aside class="partner product"><strong>${esc(c.cta[0])}</strong> ${esc(c.cta[1])} <a href="${c.cta[3]}" rel="noopener" target="_blank">${esc(c.cta[2])} →</a></aside>
${c.faq.map(([q, a]) => `<h2>${esc(q)}</h2><p>${esc(a)}</p>`).join('')}
<p class="small">Estimates only. Not tax, legal or financial advice. <a href="${url('tools/')}">More free tools</a></p>
</article>
<script>
(function(){
function m(x){return (x<0?'-':'')+'$'+Math.abs(x).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
function calc(v){${c.compute}}
function run(){var v={};document.querySelectorAll('#calc [data-k]').forEach(function(e){v[e.dataset.k]=parseFloat(e.value)||0});
 document.getElementById('out').innerHTML='<h2 style="margin-top:0">Result</h2><table style="width:100%">'+calc(v).map(function(r){
  return '<tr><td>'+(r[2]?'<b>'+r[0]+'</b>':r[0])+'</td><td style="text-align:right'+(r[2]?';font-size:1.3em':'')+'">'+(r[2]?'<b>'+r[1]+'</b>':r[1])+'</td></tr>'}).join('')+'</table>';}
document.getElementById('calc').addEventListener('input',run);run();
})();
</script>`
    }));
  }
  const all = [['etsy-fee-calculator', 'Etsy fee calculator', 'Every Etsy fee on a sale, your profit and the price you need.'],
    ...CALCS.map(c => [c.slug, c.name, c.intro])];
  write('tools/index.html', layout({
    title: 'Free Calculators for Freelancers & Small Shops | Free Invoice Maker',
    description: 'Free calculators for freelancers and small online shops: Etsy fees, freelance hourly rate, reorder point. No sign-up.',
    rel: 'tools/',
    body: `<section class="wrap hero"><h1>Free tools</h1><p>Quick calculators for freelancers and small shops. No sign-up, nothing stored.</p></section>
<article class="wrap content"><ul><li><a href="${url('')}">Free invoice generator</a>: make a PDF invoice in your browser.</li>${all.map(([s, n, d]) => `<li><a href="${url(`tools/${s}/`)}">${esc(n)}</a>: ${esc(d)}</li>`).join('')}</ul></article>`
  }));
}

// Paid spreadsheets sold on Gumroad (source: github.com/ziro0914/digital-products). Keep wording to what each file actually does.
const G = 'https://ziroflux4.gumroad.com/l/';
const SHOP = [
  ['freelancer-kit', 'Freelancer Invoice & Bookkeeping Kit', 12, 'Invoice log with overdue alerts, expenses and mileage, a monthly profit dashboard and a tax set-aside.'],
  ['tax-organizer', 'Self-Employed Tax Organizer 2026 (US)', 12, 'Income, expense and mileage logs, Schedule C totals by line and a quarterly tax set-aside estimate. Not tax advice.'],
  ['rate-calculator', 'Freelance Rate & Pricing Calculator', 7, 'Your minimum hourly, day and retainer rates, a project quote builder and a raise-your-rates simulator.'],
  ['client-tracker', 'Freelance Client Tracker & Onboarding System', 12, 'Lead pipeline with follow-up reminders, a 9-step onboarding checklist and project deadlines.'],
  ['budget-planner', 'Small Business Budget & Cash-Flow Planner', 12, '12-month budget by category, budget vs actual every month and low-cash alerts.'],
  ['inventory-tracker', 'Small Business Inventory & Stock Tracker', 12, 'Stock on hand per SKU, reorder alerts, a reorder list with order cost and a best-seller dashboard.'],
  ['etsy-profit-calculator', 'Etsy Seller Profit Calculator', 7, 'Every Etsy fee line by line, profit and margin for up to 50 listings and the price for your target margin.'],
  ['money-bundle', 'Small Business Money Bundle', 22, 'Bookkeeping kit + rate calculator + budget planner. Save $9.'],
  ['etsy-seller-bundle', 'Etsy Seller Bundle', 15, 'Inventory tracker + Etsy profit calculator. Save $4.'],
];

function buildShop() {
  write('shop/index.html', layout({
    title: 'Spreadsheet Templates for Freelancers & Small Shops | Free Invoice Maker',
    description: 'Excel and Google Sheets templates for freelancers and small online shops: bookkeeping, taxes, pricing, clients, budget, inventory and Etsy fees. One-time price.',
    rel: 'shop/',
    body: `<section class="wrap hero"><h1>Spreadsheet templates</h1><p>The free tools on this site do one job at a time. These spreadsheets keep your whole year in one file. Excel, Google Sheets and Apple Numbers. One-time price, instant download.</p></section>
<article class="wrap content">${SHOP.map(([slug, name, price, text]) => `<aside class="partner product"><strong>${esc(name)} ($${price})</strong> ${esc(text)} <a href="${G}${slug}" rel="noopener" target="_blank">See it on Gumroad →</a></aside>`).join('\n')}
<p class="small">Sold through Gumroad, which handles payment and download. Not tax, legal or financial advice.</p></article>`
  }));
}

function buildStatic() {
  // TODO(owner): set contactEmail in config.json to show a real email address on About/Contact/Privacy/Terms.
  // Until then, Contact points to the public GitHub issues page.
  const contactSentence = cfg.contactEmail
    ? `Email us at <a href="mailto:${esc(cfg.contactEmail)}">${esc(cfg.contactEmail)}</a>`
    : `Open an issue at <a href="https://github.com/${esc(cfg.repo)}/issues" rel="noopener" target="_blank">github.com/${esc(cfg.repo)}/issues</a>`;
  const githubIssues = `<a href="https://github.com/${esc(cfg.repo)}/issues" rel="noopener" target="_blank">github.com/${esc(cfg.repo)}/issues</a>`;

  write('about/index.html', layout({
    title: 'About | Free Invoice Maker', description: 'Free Invoice Maker is a free, private, browser-based invoice generator for freelancers and small businesses.', rel: 'about/',
    body: `<article class="wrap content"><h1>About Free Invoice Maker</h1><p class="small">Last updated ${BUILD_DATE}</p>
<p>Free Invoice Maker is a simple, free tool for freelancers, contractors and small businesses who need a professional invoice without signing up for accounting software. It is an independent project and is not affiliated with any of the accounting products mentioned on the site.</p>
<p>Here you can make a PDF invoice in your browser, start from ${professions.length} profession-specific invoice templates, use free calculators for rates, taxes and late payments, and read practical guides on getting paid.</p>
<p>Everything runs in your browser. We do not have a database of your invoices — there is nothing to lose or sell. Your business details are remembered only on your own device.</p>
<h2>Who runs this site</h2>
<p>Free Invoice Maker is run by one independent developer based in the Republic of Korea. There is no company or team behind it, and we do not publish paid guest posts or paid reviews.</p>
<h2>How we keep content up to date</h2>
<p>Each guide shows the date it was first published, and the date it was last revised when it has been updated. When tax rules, payment terms or software pricing change, we revise the existing guide instead of publishing a new one. Calculators use the formulas stated on each page and published fee schedules, and we review them when the underlying rates change.</p>
<p>We aim to keep guides and comparisons accurate and updated, based on published pricing and our own checks. Prices and offers change often, so confirm details on the provider's own site before buying.</p>
<p>The site is supported by advertising (including Google AdSense where shown), by partner and affiliate links to tools we think are useful, and by paid spreadsheet templates. That funding keeps the generator free and never affects what you can create. Some links are affiliate links; if you sign up through them we may earn a commission at no extra cost to you.</p>
<p>Contact: ${contactSentence}. See also our <a href="${url('privacy/')}">Privacy Policy</a> and <a href="${url('terms/')}">Terms of Use</a>.</p></article>`
  }));
  write('contact/index.html', layout({
    title: 'Contact | Free Invoice Maker', description: 'How to contact Free Invoice Maker with questions, corrections, or advertising and partnership enquiries.', rel: 'contact/',
    body: `<article class="wrap content"><h1>Contact</h1><p class="small">Last updated ${BUILD_DATE}</p>
<p>Have a question about Free Invoice Maker, found a mistake on a page, or want to suggest a new template or calculator? ${contactSentence}. We read every message and usually reply within a few business days.</p>
<h2>What to include</h2><ul><li>The page URL or feature you are writing about</li><li>For a correction: the error and, if possible, a source</li><li>For business, advertising or partnership enquiries: a short description of what you have in mind</li></ul>
<h2>Corrections</h2><p>If you spot an error in a guide or calculator, send us the page URL and what looks wrong. We check it against the original source and fix the page. When a correction changes the advice, we also update the revision date shown at the top of the guide.</p>
<h2>Please don't send invoice data</h2><p>Invoices you create are never sent to us and we do not hold customer files. Please do not email personal or client information — if you need help with the generator, describe the field or step instead and we will point you to the relevant guide.</p>
<h2>Other ways to reach us</h2><ul><li>Open an issue on GitHub: ${githubIssues}</li><li>Read our <a href="${url('about/')}">About page</a>, <a href="${url('privacy/')}">Privacy Policy</a> and <a href="${url('terms/')}">Terms of Use</a>.</li></ul></article>`
  }));
  write('privacy/index.html', layout({
    title: 'Privacy Policy | Free Invoice Maker', description: 'Privacy policy for Free Invoice Maker: what we store in your browser, cookies, Google Analytics 4, Google AdSense, affiliate links and your choices.', rel: 'privacy/',
    body: `<article class="wrap content"><h1>Privacy Policy</h1><p class="small">Last updated ${BUILD_DATE}</p>
<p>This policy explains what information Free Invoice Maker ("we", "us") uses when you visit sendinvoicefree.com (the "site") and the choices you have. The site is simple on purpose: you do not need an account, and we do not store the invoices you create.</p>
<h2>Who we are</h2><p>The site is run by the independent developer behind Free Invoice Maker, based in the Republic of Korea. For any privacy question, see our <a href="${url('contact/')}">Contact page</a>.</p>
<h2>Invoice data you enter</h2><p>Invoices are created entirely in your browser. The business name, contact details, client details, line items, logo, currency, tax rate, notes and invoice number you type in are processed on your own device and are not sent to our servers. Your business details, logo, currency, tax rate and next invoice number are saved in your browser's local storage so the next invoice is faster. You can delete them at any time by clearing site data in your browser.</p>
<h2>Hosting</h2><p>The site is a static website served by GitHub Pages (GitHub, Inc.). Like any web host, GitHub may record standard server log data such as your IP address, browser type, the pages requested and the time of the request for security and reliability. See GitHub's privacy statement for details.</p>
<h2 id="cookies">Cookies and similar technologies</h2>
<p>We store a small amount of data in your browser, and third-party services may set cookies when the relevant features are enabled:</p>
<table><thead><tr><th>Name / provider</th><th>Purpose</th><th>Type</th></tr></thead><tbody>
<tr><td>fim.v1 (this site)</td><td>Remembers your business details, logo, currency, tax rate and next invoice number so the generator is quicker next time. Essential for the tool to work as expected.</td><td>Local storage, your device only</td></tr>
<tr><td>fim.consent.v1 (this site)</td><td>Remembers whether you clicked Accept or Decline in the cookie banner.</td><td>Local storage, your device only</td></tr>
<tr><td>Google Analytics 4 (Google LLC)</td><td>Aggregate statistics such as pages visited, device type and approximate location, so we can see which pages are useful. Only enabled if you click Accept.</td><td>Third-party cookies</td></tr>
<tr><td>Google AdSense and advertising partners (Google LLC and others)</td><td>To show ads and measure them, including personalised ads based on your visits to this and other websites where you have consented, and limited data for frequency capping and fraud prevention on non-personalised ads.</td><td>Third-party cookies</td></tr>
</tbody></table>
<p>We ask for your choice with a banner on your first visit. Non-essential storage is off by default (Google Consent Mode v2: <code>ad_storage</code>, <code>ad_user_data</code>, <code>ad_personalization</code> and <code>analytics_storage</code> start as "denied") and is only turned on if you click <strong>Accept</strong>. Click <strong>Decline</strong> to keep it off; you can change your choice at any time with the <a href="${url('privacy/#cookies')}" data-consent-open>Cookie settings</a> link in the footer. Most browsers also let you block or delete cookies in their settings.</p>
<h2>Google Analytics</h2><p>Where enabled with your consent, we use Google Analytics 4 to understand aggregate usage of the site (pages visited, device type, approximate country, referring site). Google Analytics sets cookies and processes this data on Google's behalf. You can also opt out with the <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener" target="_blank">Google Analytics opt-out browser add-on</a>.</p>
<h2>Advertising (Google AdSense)</h2><p>We may show ads through Google AdSense to keep the free tools free. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the internet. If you have declined non-essential cookies, we request non-personalised ads only and advertising storage is not granted.</p>
<p>You can opt out of personalised advertising at <a href="https://www.google.com/settings/ads" rel="noopener" target="_blank">Google Ads Settings</a>, or opt out of some third-party vendors' use of cookies for personalised advertising at <a href="https://www.aboutads.info/choices/" rel="noopener" target="_blank">aboutads.info/choices</a> or <a href="https://www.youronlinechoices.eu/" rel="noopener" target="_blank">youronlinechoices.eu</a> (Europe). If you are in the EEA, UK or Switzerland, a consent prompt is shown before non-essential cookies are set, and you can withdraw consent at any time through Cookie settings.</p>
<h2>Affiliate and partner links</h2><p>Some outbound links on this site are affiliate or partner links. If you sign up or buy through one of them, we may earn a commission at no extra cost to you. When you visit a third-party site, that provider may set its own cookies and process your data under its own privacy policy. Partner links are marked with rel="sponsored" in the page source.</p>
<h2>Purchases</h2><p>Spreadsheet templates sold on this site are delivered through Gumroad, Inc. Gumroad handles checkout, payment and download. We do not receive or store your full card details; Gumroad's privacy policy and terms apply to the purchase.</p>
<h2>Your rights and choices</h2><p>Depending on where you live, you may have rights to access, correct, delete or restrict processing of your personal data, and to object to certain processing. Because we do not hold an account or database of your invoices, most requests can be handled by clearing your browser storage and using the choices above. If you are in the EEA or UK, you also have the right to complain to your local data protection authority. If you are a California resident, we do not sell your personal information for money; you can opt out of the use of cookies for personalised advertising at the links above or by clicking Decline in our banner. To make a request, <a href="${url('contact/')}">contact us</a>.</p>
<h2>Children</h2><p>The site is intended for business use and is not directed at children under 16. We do not knowingly collect personal information from children.</p>
<h2>Data retention</h2><p>Invoice data stays in your browser until you clear it. Analytics and advertising data is retained by Google according to our account settings and Google's policies. Your cookie choice is stored in your browser until you clear site data.</p>
<h2>Changes to this policy</h2><p>We may update this policy when the site's features or the law changes. The date at the top shows when it was last revised.</p>
<h2>Contact</h2><p>Questions about this policy? ${contactSentence}.</p></article>`
  }));
  write('terms/index.html', layout({
    title: 'Terms of Use | Free Invoice Maker', description: 'Terms of use for Free Invoice Maker: the free invoice generator, guides, calculators, advertising, affiliate links and paid spreadsheet templates.', rel: 'terms/',
    body: `<article class="wrap content"><h1>Terms of Use</h1><p class="small">Last updated ${BUILD_DATE}</p>
<p>These Terms of Use ("Terms") govern your use of sendinvoicefree.com (the "site"), including the free invoice generator, templates, guides, calculators and spreadsheet products. By using the site you agree to these Terms. If you do not agree, please do not use the site.</p>
<h2>1. The free invoice generator</h2><p>The invoice generator and calculators are provided free of charge and run in your browser. We do not store the invoices you create. We try to keep the site available and accurate, but we do not guarantee that it will always be uninterrupted, error-free or fit for a particular purpose. You are responsible for keeping your own copies of any invoice you create.</p>
<h2>2. No professional advice</h2><p>The templates, guides, calculators and examples on the site are general information only. They are not legal, tax, accounting or financial advice. Tax rules, invoicing requirements and payment terms differ by country, state and situation. You are responsible for the accuracy of the invoices you send and for complying with the laws that apply to you; check with a qualified professional where needed.</p>
<h2>3. Acceptable use</h2><p>You agree not to use the site to break the law, to send fraudulent or misleading invoices, to interfere with the site's operation or security, or to attempt to access it in a way that harms the site or other users.</p>
<h2>4. Content and intellectual property</h2><p>The site's design, text, guides, templates and code are owned by Free Invoice Maker or its licensors and are protected by copyright. You may use the templates and the generator to create invoices for your business without restriction, and you keep all rights to the content of your invoices. Please do not copy or republish large parts of the site's guides or templates without permission.</p>
<h2>5. Ads, affiliate links and third-party services</h2><p>The site is supported by advertising (including Google AdSense where shown), partner links and paid templates. Some partner links are affiliate links, and we may earn a commission if you sign up or purchase through them at no extra cost to you. We are not responsible for the content, products, pricing or privacy practices of third-party sites, including advertisers and the software we compare. Your use of a third-party service is governed by that provider's own terms.</p>
<h2>6. Paid spreadsheet templates</h2><p>Spreadsheet templates are sold through Gumroad, which handles payment and delivery. Prices, payment terms and refunds follow the product listing and Gumroad's terms. We are not responsible for Gumroad's availability or its payment processing.</p>
<h2>7. Disclaimer and limitation of liability</h2><p>The site and its content are provided "as is" and "as available" without warranties of any kind, to the extent permitted by law. To the maximum extent permitted by law, we will not be liable for any indirect, incidental, special or consequential damages, or for any loss of profits, revenue, data or goodwill, arising from your use of the site or the information on it. Nothing in these Terms limits liability that cannot be limited by law.</p>
<h2>8. Changes</h2><p>We may update these Terms from time to time. Changes take effect when posted on this page, and the date above shows the latest revision. Continued use of the site after a change means you accept the updated Terms.</p>
<h2>9. Governing law</h2><p>These Terms are governed by the laws of the Republic of Korea, without regard to conflict of law rules. If any provision is found unenforceable, the remaining provisions stay in effect.</p>
<h2>10. Contact</h2><p>Questions about these Terms? ${contactSentence}.</p></article>`
  }));
  write('404.html', layout({ title: 'Page not found | Free Invoice Maker', description: 'Page not found.', rel: '404.html',
    body: `<article class="wrap content"><h1>Page not found</h1><p><a href="${url('')}">Go to the free invoice generator →</a></p></article>` }));
}

function buildMeta() {
  // noindex,follow pages (profession templates outside INDEXED_TEMPLATES) are kept out of the sitemap.
  const pages = ['', 'invoice-templates/', 'guides/', 'tools/', 'shop/', 'tools/etsy-fee-calculator/', ...CALCS.map(c => `tools/${c.slug}/`), 'about/', 'contact/', 'privacy/', 'terms/',
    ...professions.filter(p => isIndexableTemplate(p.slug)).map(p => `invoice-template/${p.slug}/`), ...guides.map(g => `guides/${g.slug}/`)];
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `<url><loc>${abs(p)}</loc><lastmod>${BUILD_DATE}</lastmod></url>`).join('\n')}
</urlset>
`);
  write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${abs('sitemap.xml')}\n`);
  if (cfg.indexNowKey) write(`${cfg.indexNowKey}.txt`, cfg.indexNowKey);
  if (cfg.customDomain) write('CNAME', cfg.customDomain + '\n');
  if (cfg.adsTxt) write('ads.txt', cfg.adsTxt + '\n');
  write('.nojekyll', '');
  fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'src/app.js'), path.join(OUT, 'assets/app.js'));
  fs.copyFileSync(path.join(ROOT, 'src/style.css'), path.join(OUT, 'assets/style.css'));
  fs.copyFileSync(path.join(ROOT, 'src/consent.js'), path.join(OUT, 'assets/consent.js'));
  // static/ holds pre-generated files (e.g. Pinterest pin images from ops/make-pins.mjs)
  if (fs.existsSync(path.join(ROOT, 'static'))) fs.cpSync(path.join(ROOT, 'static'), OUT, { recursive: true });
  return pages.length;
}

fs.rmSync(OUT, { recursive: true, force: true });
buildHome();
professions.forEach(buildProfession);
buildHub();
buildGuides();
buildTools();
buildCalcs();
buildShop();
buildStatic();
const n = buildMeta();
console.log(`Built ${n} pages (${professions.length} professions, ${guides.length} guides) -> docs/`);
