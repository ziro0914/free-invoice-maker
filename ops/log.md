# Run log

## 2026-10-12 — launch
- Market research: Google AI Overviews cut search referrals to small publishers sharply (Chartbeat: −60% small sites); simple calculator sites report ~$0 revenue. Chose a tool that produces a file (PDF invoice) AI answers can't replace, plus profession-specific templates (pSEO with real utility).
- Shipped: generator (PDF, logo, 14 currencies, tax/discount, local-only data), profession pages, guides, sitemap.
- Next: owner sets up Search Console + Analytics + AdSense; daily content cadence.

## 2026-10-12 (daily run)
- Research (competitors / keyword): many free no-signup generators exist (Invoicemaker, Freebillkit, InvoiceGen on Product Hunt, PDF Generator API); "best of" lists are vendor-written. Top results for "invoice vs receipt" are from Blinksale, Billdu, SelfEmployed.com, Indy — confirms steady informational demand. Sources: https://invoicemaker.com/blog/best-invoice-maker-for-freelancers/ , https://www.selfemployed.com/invoice-vs-receipt/ , https://blinksale.com/post/invoice-vs-receipt-whats-the-difference
- Shipped: guide /guides/invoice-vs-receipt/ (~980 words). Build + check pass (39 pages).
- Metrics: none available (no analytics yet). gh issue list unavailable (GraphQL blocked); no owner info found, config.json unchanged.
- Next: guide "first invoice as a freelancer", then receipt/PAID mode in product.

## 2026-10-12 (daily run 2)
- Research: freelance-invoice guides (Remote, Wise, FreshBooks, Ruul) agree on the same core checklist; wedding-photo invoices commonly use deposit + milestone payments (vendor sources, unverified figures). Sources: https://remote.com/blog/how-to-invoice-as-a-freelancer , https://www.freshbooks.com/hub/pages/invoice-as-freelancer , https://invoicebloom.io/blog/how-to-invoice-for-photography
- Shipped: guide https://ziro0914.github.io/free-invoice-maker/guides/first-freelance-invoice/ (~925 words); IndexNow key file wired into build.mjs (config indexNowKey) + check.mjs. Build+check pass (40 pages).
- Metrics: none (no analytics). Open issues: none found via GitHub MCP; gh unavailable.
- IndexNow: NOT submitted — sandbox network policy returns 403 (CONNECT tunnel) for ziro0914.github.io and api.indexnow.org; key file + page liveness could not be verified. First submission of all 40 sitemap URLs still pending; retry when network allows.
- Next: receipt/PAID + estimate mode toggle; guide "what is a proforma invoice".

## 2026-10-13 (daily run)
- Owner info: issue #1 comment — domain postponed, AdSense on hold; Search Console/FreshBooks/GA4 still pending (no IDs given). config.json unchanged.
- Research (niche professions): wedding photographers typically use deposit + balance structure, add-ons (second shooter, travel, overtime); tax on prints vs digital varies by region. Nanny invoices list dates/hours/rate, separate extras and reimbursements. Sources: https://invoicequick.com/invoice-templates/wedding-photographer-invoice-template , https://invoicemaker.com/blog/invoice-template-for-photographers/ , https://invoicesimple.com/invoice-template/nanny-invoice
- Shipped: professions wedding-photographer, nanny (/invoice-template/wedding-photographer/, /invoice-template/nanny/). Build+check pass (42 pages).
- IndexNow: not submitted — sandbox proxy denies ziro0914.github.io (curl 000); key liveness unverifiable. Pending.
- Next: guide "proforma invoice"; estimate/quote mode.

## 2026-10-14 (local session)
- Domain https://sendinvoicefree.com live with HTTPS enforced. Added free tools hub /tools/ with Etsy fee, freelance hourly rate and reorder point calculators, each linking to a paid Gumroad product.
- IndexNow: submitted all 46 sitemap URLs for host sendinvoicefree.com from the local machine (HTTP 200). Cloud runs: if the sandbox blocks api.indexnow.org, just log it; the local session submits.

## 2026-10-14 (daily run, cloud)
- Owner info: issue #1 still open, no new IDs; config.json unchanged.
- Research (freelance pricing): hourly-to-project method = hours x rate + ~10-20% buffer; admin/proposals often eat 15-30% of time; fixed pricing needs scope/revision limits. Sources: https://uxdesign.cc/freelance-designer-101-pricing-strategies-work-capacity-6039fb6526e2 , https://aiproposer.com/tools/freelance-rate-calculator , https://blog.xolo.io/how-to-calculate-freelance-rates-with-up-to-date-rate-statistics . Also US tax set-aside commonly cited 25-35% (varies; check with a pro): https://1800accountant.com/blog/how-much-to-set-aside-for-self-employed-taxes
- Shipped: calculator https://sendinvoicefree.com/tools/freelance-project-price-calculator/ (cta -> rate-calculator $7). Hand check: 20h x $60 = 1200; x1.15 = 1380; +$50 = 1430; 50% deposit = 715; effective hourly 69. Build+check pass (47 pages).
- Next: tax set-aside calculator (cta freelancer-kit/budget-planner), guide "proforma invoice".
- IndexNow: not submitted — sandbox proxy denies api.indexnow.org and sendinvoicefree.com (curl 000); local session to submit /tools/freelance-project-price-calculator/, /tools/, /, /sitemap.xml.

## 2026-10-15 (daily run, cloud)
- Owner info: issue #1 still open, no new IDs; config.json unchanged.
- Research (proforma invoice demand): proformas are non-binding previews, usually not booked as sales, often unnumbered; commercial invoice is the main customs document (rules vary); for deposits a labelled deposit invoice is advised over a proforma. Sources: https://www.xero.com/uk/guides/what-is-a-proforma-invoice , https://www.gocomet.com/blog/commercial-invoice-vs-pro-forma-invoice/ , https://sparkreceipt.com/blog/pro-forma-invoice/ , https://magicheidi.ch/en/proforma-rechnung-schweiz
- Shipped: guide https://sendinvoicefree.com/guides/proforma-invoice/ (~1000 words; links to /, project price calculator, templates, how-to-write guide). Build+check pass (48 pages).
- Metrics: none (no analytics).
- Next: tax set-aside calculator (cta freelancer-kit/budget-planner), guide "invoice numbering", estimate/quote mode in the generator (the new guide mentions no proforma mode yet).
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com (curl 000 for ~5 min); local session to submit /guides/proforma-invoice/, /guides/, /, /sitemap.xml.

## 2026-10-15 (iMac IndexNow + health)
- URLs checked: 48
- Broken: none
- Submitted: 48 new URLs (+ home, sitemap); IndexNow HTTP 200

## 2026-10-15 (iMac IndexNow + health)
- URLs checked: 49
- Broken: none
- Submitted: 1 new URL (/shop/) + home + sitemap; IndexNow HTTP 200

## 2026-10-16 (daily run, cloud)
- Owner info: issue #1 only has the 10-13 comment; no new IDs; config.json unchanged.
- Research (tax set-aside demand): SE tax = 15.3% (12.4% SS + 2.9% Medicare) on 92.35% of net earnings; common rule of thumb 25-30% of net income, some sources say 30-40%; quarterly payments generally if you expect to owe $1,000+. Sources: https://pilot.com/calculators/self-employment-tax-calculator , https://smallbiztrends.com/estimated-taxes-for-self-employed/ , https://www.hellobonsai.com/blog/how-much-to-set-aside-1099-tax , https://1800accountant.com/blog/how-much-to-set-aside-for-self-employed-taxes
- Shipped: calculator https://sendinvoicefree.com/tools/self-employed-tax-set-aside-calculator/ (cta -> tax-organizer $12, wording from backlog; hedged "not tax advice"). Hand check: profit 60000 -> SE 8477.73; income tax 12% x (60000-4238.87)=6691.34; state 4%=2400; total 17569.07 = 29.3%; quarterly 4392.27; $1000 invoice -> 292.82. Build+check pass (50 pages).
- Metrics: none (no analytics).
- Next: guide "invoice numbering", guide on quarterly estimated taxes linking this calculator; estimate/quote mode.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com (curl 000 for ~5 min); local session to submit /tools/self-employed-tax-set-aside-calculator/, /tools/, /, /sitemap.xml.

## 2026-10-16 (iMac IndexNow + health)
- Checked 50 URLs; broken: none.
- Submitted 1 new URL(s) + / + sitemap.xml to IndexNow; HTTP 200.

## 2026-10-17 (daily run, cloud)
- Owner info: issue #1 open, only the 10-13 comment; no new IDs; config.json unchanged.
- Research (invoice numbering): consensus = unique, sequential, consistent; formats INV-0001, year+seq, client-code; UK/VAT sources disagree on gaps (strict "no gaps" vs. acceptable if cancelled invoice kept/explained per HMRC FAQ via Avalara) -> hedged in guide. Sources: https://invoicebloom.io/blog/freelance-invoice-numbering-system-best-practices , https://invoiceninja.com/blog/how-to-number-freelance-invoices/ , https://www.selfemployed.com/what-is-an-invoice-number/ , https://www.avalara.com/vatlive/en/vat-news/sequential-invoice-numbering-for-tax-invoices.html , https://www.taxfly.co.uk/academy/vat-for-small-business/valid-vat-invoices
- Shipped: guide https://sendinvoicefree.com/guides/invoice-numbering/ (~1000 words). Build+check pass (51 pages).
- Metrics: none (no analytics).
- Next: guide "late fees", estimate/quote mode toggle, a calculator (sales tax/VAT) next run.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com; local session to submit /guides/invoice-numbering/, /guides/, /, /sitemap.xml.

## 2026-10-17 (iMac IndexNow + health)
- URLs checked: 51
- Broken: none
- Submitted to IndexNow: 1 new URL(s) + home + sitemap, HTTP 200

## 2026-10-18 (daily run, cloud)
- Owner info: issue #1 not checkable (gh GraphQL blocked); OWNER_TODO has no new info; config.json unchanged.
- Research (late fees): simple monthly = amount x rate x months; compounding grows on balance; typical 1-2%/month; some places regulate/cap late fees. Source: https://www.brex.com/spend-trends/cash-flow-management/late-fees-on-invoices.md , https://enty.io/blog/how-to-calculate-and-charge-late-fees-on-invoices-a-complete-guide
- Shipped: calculator https://sendinvoicefree.com/tools/invoice-late-fee-calculator/ (cta -> freelancer-kit $12, wording from SHOP). Hand check: $5000 x 1.5% x 3 = 225 simple; 5000 x 1.015^3 - 5000 = 228.39 compounding. Build+check pass (52 pages).
- Metrics: none.
- Next: guide "how to charge late fees" linking this calculator; estimate/quote mode; sales tax/VAT calculator.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /tools/invoice-late-fee-calculator/, /tools/, /, /sitemap.xml.

## 2026-10-18 (iMac IndexNow + health)
- URLs checked: 52. Broken: none (dog-walker had one transient curl failure, 200 on recheck).
- Submitted to IndexNow: /tools/invoice-late-fee-calculator/, /, /sitemap.xml. HTTP status: 200

## 2026-10-19 (daily run, cloud)
- Owner info: gh auth failed in sandbox (issue #1 not checkable); OWNER_TODO has no new info; config.json unchanged.
- Research (late-fee practice/limits): fee must be disclosed in the agreement beforehand, not added retroactively; typical freelancer range ~1-2%/month, hybrid "1.5% or $50/25 whichever greater"; state caps vary and figures unverified -> hedged in guide; UK has statutory B2B late payment regime (check gov.uk). Sources: https://invoicemaker.com/invoice-late-fees/ , https://keepertax.com/posts/typical-late-fee-for-invoice , https://ruul.io/blog/late-payment-fees-guide , https://www.freshbooks.com/hub/invoicing/how-do-i-charge-late-fees-on-an-invoice
- Shipped: guide https://sendinvoicefree.com/guides/how-to-charge-late-fees/ (~1030 words; links to /, late-fee calculator, payment-terms, late-payment emails, first-invoice guides, freelance-writer template). Example checked: $2000 x1.5% x3 = 90 simple; compounding 91.36. Build+check pass (53 pages).
- Metrics: none.
- Next: tax-saving guide, deposits guide, estimate/quote mode, sales tax/VAT calculator.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /guides/how-to-charge-late-fees/, /guides/, /, /sitemap.xml.

## 2026-10-20 (daily run, cloud)
- Owner info: OWNER_TODO has no new info; config.json unchanged.
- Research (tax set-aside per invoice): common range ~25-35% of net profit; SE tax 15.3%; round up if unsure; estimated payments generally if expecting to owe $1,000+; varies by state. Sources: https://www.workmade.com/blog/how-much-should-a-freelancer-set-aside-for-taxes , https://www.everlance.com/blog/how-much-a-freelancer-should-set-aside-for-taxes , https://taxbracketcalc.com/self-employment/tax-set-aside-calculator/
- Shipped: guide https://sendinvoicefree.com/guides/how-much-to-save-from-each-invoice-for-taxes/ (~900 words; links to /, tax calculator, numbering, payment terms, writer template, tax-organizer). Example checked: 2000 - 20% = 1600; x30% = 480; left 1120. Build+check pass (54 pages).
- Metrics: none.
- Next: net 30 vs net 15 guide, deposits guide, estimate/quote mode, sales tax/VAT calculator.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com; local session to submit /guides/how-much-to-save-from-each-invoice-for-taxes/, /guides/, /, /sitemap.xml.

## 2026-10-21 (daily run, cloud)
- Owner info: OWNER_TODO has no new info; config.json unchanged.
- Research (Net 15 vs Net 30): sources broadly agree Net 15 is a common freelancer default for small/new clients, Net 30 is expected by larger clients; shorter terms improve cash flow; pair with late-payment clause (rates need local-law check). A cited late-payment statistic on one source was unverified -> not used. Sources: https://invoicer.ai/learn/net-30-vs-net-15-payment-terms , https://www.selfemployed.com/what-is-net-15/ , https://agiled.app/hub/agencies/net-30-vs-net-15 , https://ruul.io/blog/freelance-invoice-terms , https://www.plutio.com/freelancer-magazine/invoice-payment-terms
- Shipped: guide https://sendinvoicefree.com/guides/net-30-vs-net-15/ (~960 words; links to /, late-fee calculator, payment terms, late fees, late email, tax-save guides, proforma, writer template). Example checked: $4000 invoiced on the 1st; Net 15 -> ~16th, Net 30 -> ~31st, 15 extra days. Build+check pass (55 pages).
- Metrics: none.
- Next: deposits/retainers guide, estimate/quote mode, sales tax/VAT calculator (calculator due next run).
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com; local session to submit /guides/net-30-vs-net-15/, /guides/, /, /sitemap.xml.

## 2026-10-22 (daily run, cloud)
- Owner info: issue #1 only has the 10-13 comment; OWNER_TODO no new info; config.json unchanged.
- Research (VAT/GST/sales-tax invoice calc): competitors offer such tools (Plutio tools https://plutio.com/tools , Aus GST calculator on Product Hunt https://www.producthunt.com/products/aus-freelancer-tax-invoice-calculator ); basic method = net x rate, reverse = gross/(1+rate); rules vary by location -> hedged. No other stats used.
- Shipped: calculator https://sendinvoicefree.com/tools/vat-gst-sales-tax-invoice-calculator/ (cta -> freelancer-kit $12, existing wording). Hand check: net 1000 @20% -> tax 200, total 1200; reverse 1200/1.2 = 1000 net, 200 tax. Build+check pass (56 pages).
- Metrics: none.
- Next: deposits/retainers guide, estimate/quote mode, UK late-payment interest calc (needs verified figures).
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com; local session to submit /tools/vat-gst-sales-tax-invoice-calculator/, /tools/, /, /sitemap.xml.

## 2026-10-23 (daily run, cloud)
- Owner info: issue #1 only has the 10-13 comment; OWNER_TODO no new info; config.json unchanged.
- Research (deposits/retainers): common advice 25-50% upfront (higher for small jobs, milestones for large); deposit usually credited on final invoice; refundability wording/jurisdiction varies, sources are mostly vendor blogs/forums -> hedged. Sources: https://www.moneycrashers.com/freelance-security-deposit-upfront-payment/ , https://weareindy.com/blog/how-to-ask-for-a-deposit-or-an-upfront-payment , https://invoicebloom.io/glossary/retainer , https://www.jim.com/blog/how-to-take-deposits-from-clients
- Shipped: guide https://sendinvoicefree.com/guides/deposit-invoice-for-freelancers/ (~900 words). Example checked: 3000 x 30% = 900; 3000 - 900 = 2100. Build+check pass (57 pages).
- Metrics: none.
- Next: calculator (UK late-payment interest or milestone), estimate/quote mode.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com; local session to submit /guides/deposit-invoice-for-freelancers/, /guides/, /, /sitemap.xml.

## 2026-10-24 (daily run, cloud)
- Owner info: OWNER_TODO has no new info; config.json unchanged.
- Research (profession demand): vendors cover drone and voice-actor invoices with separate capture/editing/licence lines (https://invoicequick.com/invoice-templates/drone-invoice-template , https://paperform.co/templates/drone-pilot-invoice-template/) and session vs usage vs buyout lines (https://invoicequickly.com/blog/how-to-invoice-voice-actor , https://voiceactor.com/articles/ai-voiceover-work). Nanny/wedding-photographer already existed (backlog was stale). Usage-fee percentage claims unverified -> not used.
- Shipped: professions https://sendinvoicefree.com/invoice-template/drone-pilot/ and https://sendinvoicefree.com/invoice-template/voice-actor/. Build+check pass (59 pages).
- Metrics: none.
- Next: calculator next run (UK late-payment interest needs verified figures, or milestone/hourly-to-project), estimate/quote mode.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com; local session to submit /invoice-template/drone-pilot/, /invoice-template/voice-actor/, /, /sitemap.xml.

## 2026-10-25 (daily run, cloud)
- Owner info: OWNER_TODO has no new info; config.json unchanged.
- Research (margin vs markup for freelancers): sources agree margin = profit/price, markup = profit/cost; price from margin = cost/(1-margin). Benchmark margin figures conflict between vendors -> not used. Sources: https://www.getharvest.com/calculators/margin-vs-markup-explained , https://www.plutio.com/tools/profit-margin-calculator , https://www.skillademia.com/calculators/markup-margin-calculator/
- Shipped: calculator https://sendinvoicefree.com/tools/profit-margin-vs-markup-calculator/ (cta -> rate-calculator $7, existing wording). Hand check: cost 1800, 40% margin -> 3000 price, 66.7% markup; 30% markup -> 2340, margin 23.08%. Build+check pass (60 pages).
- Metrics: none.
- Next: milestone-billing guide, estimate/quote mode, UK late-payment interest calc (verified figures).
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com; local session to submit /tools/profit-margin-vs-markup-calculator/, /tools/, /, /sitemap.xml.

## 2026-10-26 (daily run, cloud)
- Owner info: gh auth fails in sandbox (issue #1 unchecked); OWNER_TODO has no new info; config.json unchanged.
- Research (milestone billing): sources agree on 2-4 deliverable-based payment points, example 30/40/30 split, 50/50 for short jobs, milestones for work beyond ~4-6 weeks; risks = vague milestones and slow client approvals. Examples are practitioner advice, not stats. Sources: https://stripe.com/ie/resources/more/how-to-invoice-as-a-freelancer , https://ruul.io/blog/milestone-payments-freelancers , https://www.selfemployed.com/what-is-a-milestone-payment/
- Shipped: guide https://sendinvoicefree.com/guides/milestone-billing-for-freelancers/ (~1060 words; links to /, project price calculator, payment terms, numbering, deposit, late email, late fee guides, web-developer + graphic-designer templates). Example checked: 6000 x (30%+40%+30%) = 1800+2400+1800 = 6000. Build+check pass (61 pages).
- Metrics: none.
- Next: margin-vs-markup guide, estimate/quote mode, professions (app developer, data analyst), calculator ~Oct 28.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /guides/milestone-billing-for-freelancers/, /guides/, /, /sitemap.xml.

## 2026-10-27 (daily run, cloud)
- Owner info: gh auth fails in sandbox; OWNER_TODO has no new info; config.json unchanged.
- Research (margin vs markup for service pricing): sources agree margin = profit/price, markup = profit/cost, price = cost/(1-margin); 30% markup yields ~23% margin; include own time and overhead in cost; no reliable freelance margin benchmark found -> none used. Sources: https://yourincomecalculator.com/gb/blog/profit-margin-vs-markup-why-small-business-pricing-goes-wrong , https://www.plutio.com/tools/profit-margin-calculator , https://invoicefly.com/?p=79179
- Shipped: guide https://sendinvoicefree.com/guides/margin-vs-markup-for-freelancers/ (~970 words; links to /, margin calculator, hourly rate, project price, tax calculator, tax-save, payment terms, deposit guides, web-developer + graphic-designer templates). Examples checked: 1800/(1-0.3)=2571.43; 1800*1.3=2340, profit 540 = 23.08%; 1200/0.65=1846.15, profit 646.15 = 35%. Build+check pass (62 pages).
- Metrics: none.
- Next: calculator ~Oct 28 (milestone/hourly-to-project or UK late-payment interest with verified figures), estimate/quote mode, professions (app developer, data analyst).
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /guides/margin-vs-markup-for-freelancers/, /guides/, /, /sitemap.xml.

## 2026-10-28 (daily run, cloud)
- Owner info: OWNER_TODO has no new info; config.json unchanged.
- Research (retainer pricing): sources agree on rate x reserved hours, with a modest commitment discount (~5-15% convention) or, in one source, an availability premium; overage at full rate; define rollover; use realistic utilization. Conventions, not market data. Sources: https://freelancekit.it.com/tools/retainer-calculator , https://weareindy.com/blog/monthly-retainer-contracts-why-and-how-to-use-them , https://www.hostinger.com/au/tutorials/monthly-retainers/ , https://dev.to/datanestdigital/pricing-rate-calculator-2o73
- Shipped: calculator https://sendinvoicefree.com/tools/freelance-retainer-fee-calculator/ (cta -> rate-calculator $7, existing wording). Hand check: 100 x 20 = 2000; 10% off = 1800; effective 90/h; 5 extra h = 500; month total 2300; year 21600. Build+check pass (63 pages).
- Metrics: none.
- Next: retainer guide, estimate/quote mode, professions (app developer, data analyst).
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /tools/freelance-retainer-fee-calculator/, /tools/, /, /sitemap.xml.

## 2026-10-29 (daily run, cloud)
- Owner info: OWNER_TODO has no new info; config.json unchanged (gh not used; issue #1 not re-read).
- Research (retainer agreements): sources describe rollover options (none/capped/expiry), 30-day notice as common, invoicing in advance, overage at full or slightly higher rate, 5-15% discount convention; practitioner advice, not stats. Sources: https://invoicebloom.io/blog/retainer-invoice-guide-freelancers , https://www.selfemployed.com/what-is-a-retainer-agreement-guide-for-freelancers/ , https://sprintlaw.com.au/articles/retainer-agreement-template-a-practical-guide/ , https://www.creativebloq.com/professional-development/creative-careers/how-to-stop-scope-creep-as-a-freelancer
- Shipped: guide https://sendinvoicefree.com/guides/how-to-price-a-freelance-retainer/ (~880 words; links to /, retainer + hourly calculators, payment terms, late fees, numbering, deposit, milestone guides, consultant + VA templates). Example checked: 20x100=2000; 10% off=1800; 3 extra h x100=300; invoice 2100. Build+check pass (64 pages).
- Metrics: none.
- Next: estimate/quote mode, professions (app developer, data analyst), calculator ~Oct 31.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /guides/how-to-price-a-freelance-retainer/, /guides/, /, /sitemap.xml.

## 2026-10-30 (daily run, cloud)
- Owner info: OWNER_TODO has no new info; config.json unchanged.
- Research (app dev / data analyst invoicing): sources agree milestone lines tied to acceptance events, change requests listed separately, pass-through costs shown at cost, maintenance as hours x rate; analysts name task + tool per line. Rate figures in sources vary and are vendor marketing -> not used as claims. Sources: https://www.novo.co/invoicing/freelance-developers , https://invoicequick.com/invoice-templates/app-developer-invoice-template , https://everhour.com/invoices/invoice-template-for-data-analysts , https://invoicequick.com/invoice-templates/data-analyst-consultant-invoice-template
- Shipped: professions https://sendinvoicefree.com/invoice-template/app-developer/ and https://sendinvoicefree.com/invoice-template/data-analyst/. Build+check pass (66 pages).
- Metrics: none.
- Next: estimate/quote mode, calculator ~Oct 31/Nov 1 (UK late-payment interest w/ verified figures, or hourly-to-project), professions illustrator + tattoo artist.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /invoice-template/app-developer/, /invoice-template/data-analyst/, /, /sitemap.xml.

## 2026-10-31 (daily run, cloud)
- Owner info: OWNER_TODO has no new info; config.json unchanged.
- Research (day rate): sources agree day rate = (target income + expenses) / billable days; billable-day assumptions vary widely (~187 to ~220 of ~260 weekdays); some add tax before dividing. Unverified figures not used as claims. Sources: https://www.xero.com/uk/guides/pricing-freelance-services/ , https://www.9am.works/freelancer-academy/blog/freelance-day-rate-187-days-formula-benchmark , https://freelancekit.it.com/tools/day-rate-calculator , https://www.calckit.co.uk/tools/freelancer-rate-calculator
- Shipped: calculator https://sendinvoicefree.com/tools/freelance-day-rate-calculator/ (cta -> rate-calculator $7, existing wording). Hand check: (60000+6000)/0.75 = 88000; 46x5x0.7 = 161 days; 88000/161 = 546.58/day; /8 = 68.32/h; /12 = 7333.33/mo. Build+check pass (67 pages).
- Metrics: none.
- Next: day-rate guide, estimate/quote mode, professions illustrator + tattoo artist, UK late-payment interest calc (verified figures).
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /tools/freelance-day-rate-calculator/, /tools/, /, /sitemap.xml.

## 2026-11-01 (daily run, cloud)
- Owner info: OWNER_TODO has no new info; config.json unchanged.
- Research (illustrator / tattoo invoicing): illustrator sources recommend separate lines for sketches, final art, revisions and usage license, with a usage summary (medium, exclusivity, duration, territory); revision caps of 2-3 rounds are a convention. Tattoo sources show design fee, deposit credited as a negative line, and a $0 touch-up line; touch-up windows vary by studio (e.g. 60 days vs 3 months). Vendor template pages, not stats. Sources: https://invoicer.ai/invoice-templates-for-illustrators , https://hellobonsai.com/invoice-template/adobe-illustrator , https://www.novo.co/invoicing/tattoo-studios , https://invoicequickly.com/blog/how-to-invoice-tattoo-artist
- Shipped: professions https://sendinvoicefree.com/invoice-template/illustrator/ and https://sendinvoicefree.com/invoice-template/tattoo-artist/. Sample math checked: illustrator 150+600+120+200=1070; tattoo 100+750-100+0=750. Build+check pass (69 pages).
- Metrics: none.
- Next: day-rate/billable-days guide, estimate/quote mode, professions hair stylist + carpenter, calculator ~Nov 3.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /invoice-template/illustrator/, /invoice-template/tattoo-artist/, /, /sitemap.xml.

## 2026-11-02 (daily run, cloud)
- Owner info: OWNER_TODO has no new info; config.json unchanged.
- Research (billable days): sources start from ~260 weekdays, subtract holidays/public holidays/sick days, then apply utilization (80% "healthy" in one, 50-70% in others); common cited range ~130-180 billable days; utilization drives the result. Conventions, not stats. Sources: https://freelancepaycalculator.com/billable-days/ , https://practicaltools.co/guides/how-to-set-your-freelance-rate , https://growtoria.com/freelance-day-rate-calculator/
- Shipped: guide https://sendinvoicefree.com/guides/how-many-billable-days-per-year-freelancer/ (~935 words; links to /, day rate, hourly, tax set-aside calcs, payment terms, deposit, milestone, retainer, numbering guides, consultant template). Example checked: 260-40=220; x0.7=154; 88000/154=571.43 (naive 338.46); /8=71.43; 60%->666.67, 80%->500. Build+check pass (70 pages).
- Metrics: none.
- Next: calculator ~Nov 3 (UK late-payment interest w/ verified figures, or hourly-to-project), estimate/quote mode, professions hair stylist + carpenter.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /guides/how-many-billable-days-per-year-freelancer/, /guides/, /, /sitemap.xml.

## 2026-11-03 (daily run, cloud)
- Owner info: issue #1 still open, no new info; OWNER_TODO empty; config.json unchanged.
- Research (scope creep / project buffers): sources use hours x rate x (1+buffer); buffer suggestions conflict (10-25% Harvest, 15-30% bushe, 20-30% others, 10-20% of hours); buffer doesn't replace written scope; overrun % = extra/estimated hours. Vendor pages, no stats used. Sources: https://getharvest.com/project-management/freelance-project-quote-calculator , https://bushe.co/tools/project-price-calculator/ , https://tool.teamzlab.com/freelance/scope-creep-cost-calculator/ , https://wayfront.com/blog/project-based-pricing
- Shipped: calculator https://sendinvoicefree.com/tools/scope-creep-cost-calculator/ (cta -> rate-calculator $7, existing wording). Hand check: 3000/30=100; 3000/42=71.43; overrun 12h = 40%; 12x100=1200 unpaid; 42x100=4200. Build+check pass (71 pages).
- Metrics: none.
- Next: scope-creep guide, estimate/quote mode, professions hair stylist + carpenter.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /tools/scope-creep-cost-calculator/, /tools/, /, /sitemap.xml.

## 2026-11-04 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged.
- Research (hair stylist / carpenter invoicing): hair sources suggest one line per service/retail product, tips on a separate line, booth rent and commission kept off client invoices, sales tax often differs for retail vs services (varies; vendor blogs). Carpenter sources: separate labor and materials, itemize materials, deposit as credit, milestone billing; materials markup quoted at 10-25% (rule of thumb only, not used as a claim). Sources: https://www.novo.co/invoicing/hair-salons , https://invoicemaker.com/blog/invoice-template-for-hair-stylists/ , https://invoicequickly.com/blog/how-to-invoice-hairdresser , https://www.hellobonsai.com/invoice-template/carpenter , https://pro.houzz.com/pro-learn/blog/carpenter-invoice-template-example , https://invoicer.ai/invoice-templates-for-carpenters
- Shipped: professions https://sendinvoicefree.com/invoice-template/hair-stylist/ and https://sendinvoicefree.com/invoice-template/carpenter/. Sample math: hair 65+120+44+20=249; carpenter 24x55=1320+640-500=1460. Build+check pass (73 pages).
- Metrics: none.
- Next: scope-creep guide, estimate/quote mode, calculator ~Nov 6, professions HVAC + roofer.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /invoice-template/hair-stylist/, /invoice-template/carpenter/, /, /sitemap.xml.

## 2026-11-05 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged.
- Research (scope creep / change orders): sources agree on a written change clause, classifying requests (defect / clarification / change), one-page change request with cost + schedule impact + dated approval, offering options, and retroactive change requests being acceptable; legal treatment varies by jurisdiction. Sources: https://www.9am.works/freelancer-academy/blog/scope-creep-freelancers-change-request-process , https://getpaidfirst.ai/blog/change-order-template-for-freelancers , https://dev.to/hermes_820f031ccd971d4dc5/how-to-handle-scope-creep-with-a-one-page-change-request-template-included-1c2d , https://pynglo.com/blog/change-order-email-scope-expands
- Shipped: guide https://sendinvoicefree.com/guides/how-to-handle-scope-creep-freelancer/ (~1100 words; links to /, scope-creep + project price calculators, deposit, milestone, numbering, payment terms, retainer guides, consultant + web-developer templates). Example checked: 3000/30=100; 3000/42=71.43; 12x100=1200; total 4200. Build+check pass (74 pages).
- Metrics: none.
- Next: estimate/quote mode, calculator ~Nov 6, professions HVAC + roofer.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /guides/how-to-handle-scope-creep-freelancer/, /guides/, /, /sitemap.xml.

## 2026-11-06 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh issue list blocked by GraphQL restriction in sandbox).
- Research (effective hourly rate): sources agree on (revenue - overhead) / (billable + non-billable hours); admin-time assumptions vary and are vendor anecdotes (not used as claims). Sources: https://everhour.com/calculators/how-to-calculate-effective-hourly-rate , https://rize.io/tools/rate-calculator , https://freelancekit.it.com/tools/effective-hourly-rate-calculator , https://dev.to/kuroha/the-hourly-rate-math-most-freelancers-get-wrong-4g8b ; hourly-to-project: https://mentorcruise.com/freelance-rate-calculator/
- Shipped: calculator https://sendinvoicefree.com/tools/effective-hourly-rate-calculator/ (cta -> rate-calculator $7, existing wording). Hand check: (6000-600)=5400; 90+40=130h; 5400/130=41.54; 6000/90=66.67; 90/130=69%. Build+check pass (75 pages).
- Metrics: none.
- Next: effective-rate guide, estimate/quote mode, professions HVAC + roofer.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /tools/effective-hourly-rate-calculator/, /tools/, /, /sitemap.xml. (Pushed as ab24f1d; note: HEAD was detached, pushed via HEAD:main.)

## 2026-11-07 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (HVAC / roofing invoicing): HVAC sources: separate diagnostic/service call fee, labor hours x rate, parts with qty/unit cost, refrigerant by the pound, disclose after-hours surcharge, warranty terms. Roofing sources: separate materials/labor/tear-off/disposal/permits, deposit shown as credit (30-50% quoted as a guideline; some states limit deposits), milestone billing; tax varies by state. Vendor pages, no stats used. Sources: https://www.novo.co/invoicing/hvac-technicians , https://www.fieldpulse.com/resources/blog/hvac-invoice-template , https://www.housecallpro.com/resources/hvac-service-invoice/ , https://www.housecallpro.com/resources/roofing-invoice-template-example/ , https://jobnimbus.com/tools/roofing-invoice-template , https://www.depositfix.com/blog/roofing-invoice-pdf
- Shipped: professions https://sendinvoicefree.com/invoice-template/hvac-technician/ and https://sendinvoicefree.com/invoice-template/roofer/. Sample math: HVAC 89+190+145+120=544; roofer 900+3200+2700-2000=4800. Build+check pass (77 pages).
- Metrics: none.
- Next: effective-rate guide, estimate/quote mode, calculator ~Nov 10, profession pool cleaner.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /invoice-template/hvac-technician/, /invoice-template/roofer/, /, /sitemap.xml. (Pushed as 2b4632d via HEAD:main.)

## 2026-11-08 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh issue list blocked by GraphQL restriction).
- Research (billing vs effective rate): sources define effective rate as revenue / all hours (billable + non-billable); one example $200/h with 40% admin = $120/h; "60-70% billable" and "35-45% lower after taxes" are rules of thumb only (not used as claims). Sources: https://rize.io/blog/freelance-time-tracking , https://rize.io/tools/rate-calculator , https://dev.to/taskford/billable-vs-non-billable-hours-what-every-freelancer-should-know-4e9b , https://www.dayflow.so/blog/how-to-calculate-your-real-hourly-rate/ , https://solohourly.com/guides/how-many-billable-hours-per-week-is-realistic
- Shipped: guide https://sendinvoicefree.com/guides/effective-hourly-rate-vs-billing-rate/ (~940 words; links to /, effective-rate, hourly, project price, scope-creep, tax calculators + payment terms, deposit, retainer, billable-days, scope-creep guides). Example checked: 24x75=1800; /40=45; 24/40=60%; 50/0.6=83.33; 50/0.5=100; 50/0.7=71.43. Build+check pass (78 pages).
- Metrics: none.
- Next: estimate/quote mode, calculator ~Nov 10, profession pool cleaner + pressure washing.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /guides/effective-hourly-rate-vs-billing-rate/, /guides/, /, /sitemap.xml.

## 2026-11-09 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged.
- Research (salary-to-freelance conversion): sources use (target income + expenses + benefits + tax reserve) / annual billable hours; benefit/markup figures (e.g. benefits 25-40% of salary, rates 25-50% higher) vary by vendor and are rules of thumb only (not used as claims); project pricing gets little coverage. Sources: https://ceocult.com/tools/freelance-rate-calculator , https://www.contractrates.fyi/incomecalculator , https://themincave.com/tools/salary-to-freelance-rate-calculator , https://rize.io/tools/rate-calculator
- Shipped: calculator https://sendinvoicefree.com/tools/salary-to-freelance-rate-calculator/ (cta -> rate-calculator $7, existing wording). Hand check: 70000x1.2765=89355; +4000=93355; 46x40x0.65=1196h; 93355/1196=78.06; salary hourly 70000/2080=33.65; ratio 2.32x. Build+check pass (79 pages).
- Metrics: none.
- Next: salary-to-freelance guide, estimate/quote mode, professions pool cleaner + pressure washing.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /tools/salary-to-freelance-rate-calculator/, /tools/, /, /sitemap.xml. (Pushed as 9a2d24c via HEAD:main.)

## 2026-11-10 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (pool service / pressure washing invoices): pool sources agree on a monthly service line with visit count/dates, chemicals itemized with quantities, one-time repairs separate; whether chemicals are bundled in a flat fee is disputed (vendor opinions); tax on chemicals/parts varies by state. Pressure washing sources: itemize each surface with area, note pressure vs soft wash, minimum job charge and travel fee; per-sq-ft ranges are vendor figures and vary, not used as claims (sample rates are labeled examples). Sources: https://www.reliabills.com/blog/pool-service-invoice-template/ , https://www.novo.co/invoicing/pool-service , https://tradetab.co/blog/pool-service-invoice-template , https://invoicezap.app/blog/pressure-washing-invoice-template/ , https://invoicemaker.com/templates/estimate/pressure-washing , https://www.showthereceipts.app/resources/pressure-washing-price-calculator
- Shipped: professions https://sendinvoicefree.com/invoice-template/pool-cleaner/ and https://sendinvoicefree.com/invoice-template/pressure-washing/. Sample math: pool 4x35=140+48+22+40=250; pressure 600x0.25=150+250x0.3=75+45+25=295. Build+check pass (81 pages).
- Metrics: none.
- Next: calculator ~Nov 13 (UK late-payment interest w/ verified gov.uk figures), salary-to-freelance guide, estimate/quote mode, professions moving company + catering.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /invoice-template/pool-cleaner/, /invoice-template/pressure-washing/, /, /sitemap.xml. (Pushed as 604e48e via HEAD:main.)

## 2026-11-11 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (employee-to-freelance rate conversion): sources say salary/2,080 undercharges; use (salary + benefits + payroll/SE tax + costs) / billable hours; overhead uplift of 20-40% and 1.3-2x multipliers are vendor rules of thumb only (not used as claims; our example percentages are labeled placeholders). Common mistakes: assuming 100% billable, ignoring unpaid leave, never raising rates, discounting early. Sources: https://www.financialaha.com/articles/salary-converter-calculator-annual-to-hourly/ , https://themincave.com/tools/salary-to-freelance-rate-calculator , https://wildandfreetools.com/blog/freelance-rate-vs-salary-how-to-compare/ , https://freelancepricing.com/guides/contractor-rate-guide , https://salario.io/blog/freelance-rate-calculator-guide/
- Shipped: guide https://sendinvoicefree.com/guides/salary-to-freelance-rate-guide/ (~950 words; links to /, salary-to-freelance, tax set-aside, day rate, project price, effective-rate calculators + scope-creep, effective-rate, retainer, deposit, payment-terms guides). Example checked: 70000x1.2765=89355; +4000=93355; 46x40x0.65=1196h; 93355/1196=78.06; 70000/2080=33.65; ratio 2.32x; day rate x8=624. Build+check pass (82 pages).
- Metrics: none.
- Next: calculator ~Nov 13, estimate/quote mode, professions moving company + catering, rate-raise guide.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /guides/salary-to-freelance-rate-guide/, /guides/, /, /sitemap.xml. (Pushed as 9c7abf2 via HEAD:main.)

## 2026-11-12 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (moving / catering invoices): movers: labor as crew size x hours x rate with start/end times, truck/travel fee as separate line (flat vs yard-to-yard varies), packing materials and surcharges (stairs, long carry, bulky), deposit credit; licensing/insurance and interstate rules vary. Caterers: per-person lines with locked final guest count, staff by role/hours, rentals separate, service charge defined (gratuity vs business charge, tax treatment varies), deposit credited. Vendor pages; per-person price ranges not used as claims. Sources: https://www.novo.co/invoicing/movers , https://www.xero.com/ae/templates/invoice-template/moving-company-template/ , https://invoicemaker.com/template/service/moving-company/ , https://www.novo.co/invoicing/caterers , https://paperform.co/templates/catering-invoice-template/ , https://invoicefly.com/free-resources/free-templates/free-invoice-templates/catering-invoice-template/
- Shipped: professions https://sendinvoicefree.com/invoice-template/moving-company/ and https://sendinvoicefree.com/invoice-template/caterer/. Sample math: moving 15x50=750+120+85+40-100=895; catering 50x32=1600+250+90+160-500=1600. Build+check pass (84 pages).
- Metrics: none.
- Next: calculator ~Nov 13 (UK late-payment interest w/ verified gov.uk figures, or hourly-to-project), estimate/quote mode, professions florist + yoga instructor, rate-raise guide.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /invoice-template/moving-company/, /invoice-template/caterer/, /, /sitemap.xml. (Pushed as 190a4bd via HEAD:main.)

## 2026-11-13 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (hourly-to-project pricing): sources agree on hours x rate + buffer, check the quote divides back to target rate; buffer suggestions (10-30%, 35-50% unfamiliar) are vendor rules of thumb, not used as claims. Sources: https://projectcostcalculators-gh.pages.dev/freelance-service-pricing-calculator , https://waveapps.com/freelancing/hourly-vs-project-rates , https://toggl.com/blog/flat-rate-vs-hourly . UK late payment: 8% over BoE base rate, simple interest, fixed sums by debt size (only the 40 and 100 tiers confirmed in search; calculator takes the fixed sum as a user input with a placeholder). Sources: https://www.gov.uk/late-commercial-payments-interest-debt-recovery/claim-debt-recovery-costs , https://www.smallbusinesscommissioner.gov.uk/interest-calculator-guidance-page/
- Shipped: calculator https://sendinvoicefree.com/tools/uk-late-payment-interest-calculator/ (cta -> freelancer-kit $12, existing wording). Hand check: 8+4=12%; 2000x0.12x45/365=29.59; per day 0.66; +70 fixed placeholder -> 2099.59. Build+check pass (85 pages).
- Metrics: none.
- Next: estimate/quote mode, professions florist + yoga instructor, rate-raise guide, hourly-to-fixed-fee quote calculator.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /tools/uk-late-payment-interest-calculator/, /tools/, /, /sitemap.xml. (Pushed as e760faf via HEAD:main.)

## 2026-11-14 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (florist / yoga invoices): florist sources: itemize by category (personal flowers, ceremony, reception), delivery/setup/breakdown as separate lines, deposit as a negative "Deposit received" credit; deposit percentages/timing vary by vendor (not used as claims). Yoga sources: separate studio classes from private sessions, prepaid packages (5-10 sessions) with expiry, studios pay per class or base + per head, travel/rental as separate lines; $80-150 private rates are vendor figures, not used. Sources: https://www.fiory.ai/blog/wedding-florist-invoice-guide , https://www.invoicesimple.com/invoice-template/florist-invoice/ , https://invoicer.ai/invoice-templates-for-florists , https://www.filecurrent.com/blog/yoga-invoice-template , https://invoicequick.com/invoice-templates/yoga-instructor-invoice-template , https://cleverinvo.com/invoice-template/yoga-fitness-instructor
- Shipped: professions https://sendinvoicefree.com/invoice-template/florist/ and https://sendinvoicefree.com/invoice-template/yoga-instructor/. Sample math: florist 120+3x55=165+340+85-300=410; yoga 8x45=360+5x70=350+2x15=30+2x60=120=860. Build+check pass (87 pages).
- Metrics: none.
- Next: estimate/quote mode, music teacher profession + new pool, rate-raise guide, hourly-to-fixed-fee quote calculator ~Nov 17.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /invoice-template/florist/, /invoice-template/yoga-instructor/, /, /sitemap.xml. (Pushed as bbc4bc3 via HEAD:main.)

## 2026-11-15 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (raising freelance rates): sources agree on written notice (30-60 days, longer for retainers), standalone email, no apology, honor in-progress projects; 10-20% annual increase and yearly review are vendor rules of thumb (hedged in guide); sources split on new-client-first vs same increase for all. Sources: https://solidgigs.com/blog/?p=2250 , https://harpoonapp.com/blog/successfully-raise-freelance-rates , https://www.flexjobs.com/blog/post/how-to-raise-your-freelance-rates , https://twine.net/blog/how-to-raise-your-rates , https://agiled.app/hub/agencies/how-to-raise-your-rates , https://expertfreelancing.com/how-to-raise-freelance-rates
- Shipped: guide https://sendinvoicefree.com/guides/how-to-raise-freelance-rates/ (~980 words; links to /, effective-rate, salary-to-freelance, tax set-aside calculators + effective-rate, retainer, scope-creep, payment-terms guides). Example checked: 60x1.10=66; 60x1.15=69; 60x1.03=61.80; 60/66=0.909; 60/69=0.870. Build+check pass (88 pages).
- Metrics: none.
- Next: hourly-to-fixed-fee quote calculator ~Nov 17, estimate/quote mode, music teacher + notary professions.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /guides/how-to-raise-freelance-rates/, /guides/, /, /sitemap.xml. (Pushed as bbe5248 via HEAD:main.)

## 2026-11-16 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (early payment discounts on invoices): formula = discount/(100-discount) x 365/(net days - discount days); 2/10 net 30 is about 37% annualized (360-day textbooks give ~36.7%, compounding ~43.9%); BDC rule of thumb: only worth offering if your cost of money exceeds ~37% or cash is tight; 1/10 net 30 is about 18%. Mostly vendor/lender blogs. Sources: https://www.accountingtools.com/articles/credit-terms-and-the-cost-of-credit , https://touro.pressbooks.pub/corporatefinance/?p=419 , https://bdc.ca/en/articles-tools/money-finance/manage-finances/early-payment-discount-big-returns-business , https://tipalti.com/resources/learn/early-payment-discount/
- Shipped: calculator https://sendinvoicefree.com/tools/early-payment-discount-calculator/ (cta -> freelancer-kit $12, existing wording). Hand check: 1000x2%=20; paid 980; 2/98x365/20=37.24%; interest to wait 20 days at 12% = 980x0.12x20/365=6.44; net cost 13.56. Build+check pass (89 pages).
- Metrics: none.
- Next: early-payment-discount guide (net 30 vs discount), estimate/quote mode, professions music teacher + notary.
- IndexNow: not submitted — sandbox proxy denies api.indexnow.org; local session to submit /tools/early-payment-discount-calculator/, /tools/, /, /sitemap.xml. (Pushed as b552942 via HEAD:main.)

## 2026-11-17 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (music teacher / notary invoices): music: month + lesson count line, per-lesson rate, materials/exam fees separate, cancellation/make-up policy on the invoice (e.g. 24h notice), package expiry; "lessons generally not taxed" is one vendor claim, hedged. Notary: notarial act fee separate from travel/printing; many states cap act fees but not travel (vendor claim; hedged "check local rules"); loan signing = flat fee + adders. $5-15 / $75-200 ranges not used. Sources: https://www.invoicesimple.com/invoice-template/music-lesson-invoice/ , https://invoicequick.com/invoice-templates/piano-teacher-invoice-template , https://invoize.app/invoice-templates/music-teacher-invoice-template/ , https://www.nationalnotary.org/knowledge-center/notary-invoice-template , https://agiled.app/invoice-templates/notary , https://invoicequick.com/invoice-templates/notary-invoice-template
- Shipped: professions https://sendinvoicefree.com/invoice-template/music-teacher/ and https://sendinvoicefree.com/invoice-template/notary/. Sample math: music 4x45=180+22+60+20=282; notary 3x10=30+35+20x0.5=10+15=90. Build+check pass (91 pages).
- Metrics: none.
- Next: early-payment-discount guide, estimate/quote mode, new professions (bartender, personal chef, window cleaner), calculator ~Nov 19.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com; local session to submit /invoice-template/music-teacher/, /invoice-template/notary/, /, /sitemap.xml. (Pushed as 283f17e via HEAD:main.)

## 2026-11-18 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (early payment discount wording / whether freelancers should offer): sources agree on 2/10 net 30 meaning and ~37% annualized figure; disagree on whether to offer (suits corporate AP clients; pointless if clients pay on time); wording tips: put near total, use dates, state scope (before tax/freight), pair with late fee optionally. Sources: https://www.freshbooks.com/blog/?p=61300 , https://tipalti.com/resources/learn/early-payment-discount/ , https://fitsmallbusiness.com/early-payment-discounts/ , https://www.xero.com/small-business-guides/invoicing/invoice-payment-terms/ , https://racklify.com/encyclopedia/how-to-write-payment-terms-on-invoices-wording-net-dates-discounts-and-late-fees/
- Shipped: guide https://sendinvoicefree.com/guides/early-payment-discount-2-10-net-30-explained/ (~915 words; links to calculators + 5 guides). Example checked: 1000x2%=20, receive 980; 2/98x365/20=37.2%; 980x0.12x20/365=6.44. Build+check pass (92 pages).
- Metrics: none.
- Next: estimate/quote mode, professions bartender/personal chef/window cleaner/dog groomer, calculator ~Nov 19.
- IndexNow: not submitted — sandbox proxy denies sendinvoicefree.com and api.indexnow.org; local session to submit /guides/early-payment-discount-2-10-net-30-explained/, /guides/, /, /sitemap.xml. (Pushed as 6196129 via HEAD:main.)

## 2026-11-19 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged.
- Research (clients needed for income goal): sources agree on goal+costs+tax grossed up, divided by average project/client value; reverse funnel (clients -> proposals via win rate); churn = lost/start clients. Figures like 40% churn, 10% Upwork reply rate are vendor/platform data, not used as claims (defaults labeled placeholders). Sources: https://freelanceguide.pages.dev/tools/income-goal-calculator , https://solohourly.com/tools/income-goal-calculator , https://www.growthmentor.com/blog/escape-feast-or-famine-freelancing , https://bookipi.com/?p=40262
- Shipped: calculator https://sendinvoicefree.com/tools/how-many-clients-do-i-need-calculator/ (cta -> client-tracker $12, wording from existing shop entry). Hand check: (80000+6000)/0.75=114666.67; /8000=14.33 -> 15 clients; 15/0.25=60 proposals/yr = 5/month. Build+check pass (93 pages).
- Metrics: none.
- Next: guide on building a client pipeline / win rate, estimate/quote mode, professions bartender/personal chef/window cleaner/dog groomer.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-11-19 (owner request: GA4 + Search Console 연결)
- ✅ Google Search Console: `https://sendinvoicefree.com/` (URL 접두어) 속성 생성, **HTML 태그 방식으로 소유권 확인 완료** (토큰 `3If-J_jyE53T0GJQzYqkmcp2Di-C6HBnpSSMbsbkgFY`), `sitemap.xml` 제출 → 상태 성공, 93개 URL 발견.
- ✅ GA4: 계정 `senior.inglish.co.kr`(a8524201) 아래 속성 **sendinvoicefree.com**(p565150811) + 웹 스트림 `https://sendinvoicefree.com` (스트림 ID 16371130088) 생성. **측정 ID `G-MQCQQKEBJ2`**. 시간대 아시아/서울, 통화 USD, 향상된 측정 ON. 실시간 보고서에서 활성 사용자 1명 수신 확인.
- ✅ GA4 ↔ Search Console 제품 링크 생성(속성 `https://sendinvoicefree.com/` ↔ 스트림 16371130088).
- 반영 위치: `config.json`의 `gaId`·`googleSiteVerification` (build.mjs가 모든 페이지에 gtag + meta 생성). 커밋 `b0067a5`, Pages 배포 성공, 라이브 93페이지 전부에 태그 포함 확인.
- ⚠️ 남은 일(사장님 계정 필요): AdSense(도메인 필요, 보류 중), FreshBooks 제휴 가입, Pinterest 비즈니스 계정 → issue #1 참고. GA4/GSC는 더 이상 에스컬레이션 불필요.

## 2026-11-20 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json already has GA4/GSC from 11-19; nothing new.
- Research (bartender / personal chef invoices): bartender: labor = rate x hours x number of bartenders, barback and setup/strike as separate lines, supplies/glassware/permits separate, deposit 25-50% shown as credit on final invoice (vendor guidance; not used as claim), tax only on taxable items. Chef: separate labor and groceries, receipts, groceries reimbursed vs built into fee, travel per mile or zone fee; no standard markup found. Sources: https://www.novo.co/invoicing/bars , https://www.invoicesimple.com/invoice-template/bartender-invoice/ , https://invoicequick.com/invoice-templates/personal-chef-invoice-template , https://invoicer.ai/invoice-templates-for-personal-chefs , https://ailawyer.pro/templates/private-chef-agreement-template-services-fees-and-terms
- Shipped: professions https://sendinvoicefree.com/invoice-template/bartender/ and https://sendinvoicefree.com/invoice-template/personal-chef/. Sample math: bartender 8x45=360+4x25=100+2x45=90+60-150=460; chef 240+132.40+22x0.65=14.30+30=416.70. Build+check pass (95 pages).
- Metrics: none.
- Next: calculator ~Nov 22 (e.g. per-sq-ft price calculator), pipeline/win-rate guide, estimate/quote mode, professions window cleaner, dog groomer.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-11-21 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh GraphQL blocked in sandbox, issues not checked).
- Research (window cleaner / dog groomer invoices): window: itemize pane counts, interior vs exterior, add-ons (screens, tracks, sills), ladder/high-access separate, PO numbers for commercial; groomer: base fee by breed/size, add-ons (de-matting, teeth, nail grinding) as own lines, each pet separate, late-pickup fee separate, mobile travel separate; sales tax varies (hedged). Prices in samples are examples, not market claims. Sources: https://www.getjobber.com/free-tools/invoice-generator/window-cleaning/ , https://invoicequick.com/invoice-templates/window-cleaning-invoice-template , https://invoicebloom.io/invoice-template-dog-groomer , https://invoicequick.com/invoice-templates/groomer-invoice-template , https://schedulingkit.com/invoicing/pet-groomers
- Shipped: professions https://sendinvoicefree.com/invoice-template/window-cleaner/ and https://sendinvoicefree.com/invoice-template/dog-groomer/. Sample math: window 24x5=120+24x4=96+8x6=48+40=304; groomer 65+15+10+8+12=110. Build+check pass (97 pages).
- Metrics: none.
- Next: calculator ~Nov 22 (per-sq-ft price calculator), pipeline/win-rate guide, estimate/quote mode, new professions (locksmith, tailor, auctioneer, lawn care).
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-11-22 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (area-based pricing): pressure washing guides use area x rate per sq ft (e.g. 30x20=600 sq ft at $0.20 = $120) or cost-plus / margin formulas; trades vary by surface and condition; search returned nothing usable for painting/flooring, so calculator is generic and defaults are labeled placeholders (no market rate claims). Sources: https://www.getjobber.com/academy/pressure-washing/how-to-price-pressure-washing-jobs/ , https://housecallpro.com/resources/how-to-price-pressure-washing-jobs , https://www.freshbooks.com/hub/pages/estimate-power-washing-jobs , https://www.joist.com/workshop/estimating-pricing/pressure-washing-pricing-guide/
- Shipped: calculator https://sendinvoicefree.com/tools/price-per-square-foot-calculator/ (cta -> rate-calculator $7, existing wording). Hand check: 30x20=600 sq ft; x0.25=150; minimum 100 not binding -> 150; +15 materials = 165; 150/3h = 50/h. Build+check pass (98 pages).
- Metrics: none.
- Next: pipeline/win-rate guide, per-sq-ft guide, estimate/quote mode, professions locksmith, tailor, lawn care.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-11-23 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (sq-ft pricing vs hourly): sources agree sq ft is a quick ballpark, then check against labor hours, materials, overhead/margin; minimum charge for small jobs; prep/removal/access as separate lines; published ranges (e.g. interior painting, flooring) disagree and come from contractor-software marketing, so not used as claims. Sources: https://getjobber.com/academy/flooring/how-to-price-flooring-jobs , https://www.housecallpro.com/resources/painting-price-guide/ , https://www.housecallpro.com/resources/flooring-price-guide/ , https://getjobber.com/academy/painting/how-to-estimate-a-painting-job/ , https://servicetitan.com/blog/how-to-price-contractor-jobs
- Shipped: guide https://sendinvoicefree.com/guides/how-to-price-by-the-square-foot/ (~918 words; links to sq-ft calculator, rate calculators, 3 profession templates, 3 guides). Example checked: 30x20=600; x0.25=150; min 100 not binding; +15=165; 150/3h=50/h; 50/200 sq ft per hour=0.25. Build+check pass (99 pages).
- Metrics: none.
- Next: pipeline/win-rate guide, estimate/quote mode, professions locksmith, tailor, lawn care; calculator ~Nov 25.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-11-24 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (locksmith / tailor invoices): locksmith: service call/trip fee separate from labor and parts, parts with brand/model, after-hours surcharge and minimum fee as own lines, avoid vague "locksmith work" lines (template-site guidance; quoted price ranges not used as claims). Tailor: itemize by operation not garment, rush fee as separate labeled line with consent, state free-adjustment policy. Sources: https://invoicequick.com/invoice-templates/locksmith-invoice-template , https://invoiceblitz.com/locksmith-invoice-items , https://www.eonebill.ai/invoice-template/locksmith , https://billinghub.online/invoice-template/tailoring-alterations , https://getbilling.co/tailor-invoice-template/ , https://b2kit.com/templates/alterations-and-tailoring-invoice/
- Shipped: professions https://sendinvoicefree.com/invoice-template/locksmith/ and https://sendinvoicefree.com/invoice-template/tailor/. Sample math: locksmith 60+2x35=70+48+3x4=12+40=230; tailor 2x18=36+35+45+25+20=161. Build+check pass (101 pages).
- Metrics: none.
- Next: calculator ~Nov 25, pipeline/win-rate guide, estimate/quote mode, professions lawn care, auctioneer.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-11-25 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (freelancer emergency fund / cash runway): sources say 3-6 months baseline, freelancer-focused blogs lean 6-12; include business costs and irregular/annual costs; runway = cash / monthly burn. Figures like quarterly-tax ranges not used as claims. Sources: https://www.hellobrigit.com/?p=7563 , https://prowess.org.uk/why-freelancers-need-an-emergency-fund/ , https://www.jobbers.io/freelance-emergency-fund-calculator-complete-guide-to-financial-security-2026/ , https://dev.to/evvytools/how-to-calculate-your-real-monthly-expenses-as-a-freelancer-11k4 , https://www.nerdwallet.com/article/small-business/burn-rate , https://corporatefinanceinstitute.com/resources/accounting/cash-runway/
- Shipped: calculator https://sendinvoicefree.com/tools/freelance-emergency-fund-calculator/ (cta -> budget-planner $12, existing wording). Hand check: (3000+500)=3500; x6=21000; gap 21000-5000=16000; 16000/800=20 months; runway 5000/3500=1.4 months. Build+check pass (102 pages).
- Metrics: none.
- Next: emergency-fund guide linking it, pipeline/win-rate guide, estimate/quote mode, professions lawn care, auctioneer.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-11-26 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (freelancer emergency fund structure): sources agree on separate liquid insured account, keep tax money apart, 3-6 months baseline / 6-12 for variable income, plus a separate 1-3 month income-smoothing buffer; one method sizes from average of weakest 3 months. Mostly small blogs with commercial interests, so no figures used as claims. Sources: https://solofinancehub.com/blog/how-to-build-emergency-fund-irregular-income/ , https://www.moneyframe.app/blog/emergency-fund-for-freelancers , https://moneypatrol.ai/blog/emergency-fund-irregular-income , https://pennybot.io/blog/how-to-manage-irregular-income-freelancer
- Shipped: guide https://sendinvoicefree.com/guides/freelance-emergency-fund-guide/ (~920 words; links to emergency-fund, tax set-aside, effective-rate calculators + 4 guides). Example checked: (3000+500)x6=21000; gap 16000; /800=20 months; runway 5000/3500=1.4. Build+check pass (103 pages).
- Metrics: none.
- Next: pipeline/win-rate guide, estimate/quote mode, professions lawn care, auctioneer; calculator ~Nov 28.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-11-27 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (lawn care / auctioneer invoices): lawn: separate lines per service (mow/edge/blow, haul-off, numbered fertilizer round, aeration), show visit dates for recurring customers, property address; sample prices are illustrative. Auctioneer: buyer invoice (hammer + premium + tax) separate from consignor settlement (commission, expenses, net proceeds); premium/commission terms vary by agreement (sample contracts ~10-13% premium), so no rates claimed. Sources: https://invoicefly.com/free-resources/free-templates/free-invoice-templates/lawn-care-invoice-template/ , https://www.invoicefyapp.com/invoice-templates/lawn-care , https://www.paidharbor.com/invoice-template-for/landscapers , https://invoicequick.com/invoice-templates/auction-invoice-template , https://www.invoicesimple.com/invoice-template/auction-invoice/ , https://docstoc.io/document-templates/auction-sale-agreement-template
- Shipped: professions https://sendinvoicefree.com/invoice-template/lawn-care/ and https://sendinvoicefree.com/invoice-template/auctioneer/. Sample math: lawn 4x45=180+48+90+120=438; auctioneer 4x150=600+400+120+40x3=120-200=1040. Build+check pass (105 pages).
- Metrics: none.
- Next: pipeline/win-rate guide, estimate/quote mode, calculator ~Nov 28; new profession ideas (handyman-adjacent: gutter cleaner, appraiser, court reporter).
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-11-28 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (freelance rate/non-billable time; late-payment pain points): rate calculators gross up for tax/expenses and divide by billable hours; non-billable share quoted as 20-40% by vendors (estimates, not used as claims). Late payment pain: follow-up gets dropped, awkward reminders, reminders after payment; fixes: fixed reminder cadence, payment button, auto-stop on payment. Vendor stats (e.g. "85% paid late") unverified, not used. Sources: https://www.getharvest.com/calculators/hourly-rate-calculator-for-freelancers , https://www.plutio.com/tools/rate-calculator , https://www.plutio.com/freelancer-magazine/late-invoice-payments , https://www.indiehackers.com/post/validating-a-simple-automated-reminder-tool-for-late-freelance-invoices-1188f8d732 , https://www.zoom.com/en/blog/invoice-problems-and-solutions/
- Shipped: calculator https://sendinvoicefree.com/tools/late-paying-client-cost-calculator/ (cta -> freelancer-kit $12, existing wording). Hand check: 2000x12%x30/365=19.73; chase 2x50=100; per invoice 119.73; x6=718.36; 5.99% of invoice. Build+check pass (106 pages).
- Metrics: none.
- Next: guide on late-paying clients linking this calculator + late-fee calculator, pipeline/win-rate guide, estimate/quote mode, professions gutter cleaner, appraiser, court reporter; calculator ~Nov 30.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-11-29 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (chasing late-paying clients): sources converge on a staged cadence (pre-due heads-up, due date, 1-7 days friendly, 2-3 weeks firmer, ~30 days final notice naming a real next step), late fees only if agreed in writing beforehand, switch channel (phone) if email is ignored, prevention via deposits/milestones/clear terms. A "15% fewer late payments" stat is from a single vendor blog, not used. Sources: https://www.remitly.com/blog/business/what-to-do-when-a-freelance-client-pays-late/ , https://freelancedesk.online/blog/freelance-payment-reminder-sequence , https://www.invoiceforfreelance.com/blog/late-payment-recovery-freelancers , https://billkit.app/guides/late-payment-reminder-templates/ , https://www.followio.app/blog/how-to-remind-clients-unpaid-invoices
- Shipped: guide https://sendinvoicefree.com/guides/how-to-deal-with-a-client-who-always-pays-late/ (~1150 words; angle = measure cost, fix terms, keep/drop decision; links to late-paying client calculator, emergency-fund calculator, how-many-clients calculator + 7 guides). Example checked: 2000x0.12x30/365=19.73; +2x50=100; =119.73; x6=718.4. Build+check pass (107 pages).
- Metrics: none.
- Next: pipeline/win-rate guide, estimate/quote mode, professions gutter cleaner, appraiser, court reporter; calculator ~Dec 1.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-11-30 (daily run, cloud)
- Owner info: OWNER_TODO empty; config.json unchanged (gh not used).
- Research (project profitability): free calculators converge on net profit = fee - (actual hours x target rate) - direct expenses; unbilled time (calls, revisions, admin) is what drags real hourly pay down; sources disagree on whether to subtract tax, and one tool's "35-50% healthy margin" is a single-vendor rule of thumb, not used. Quarterly-tax search: sources disagree on due dates and methods (safe harbor vs annualized), so no tax figures used. Sources: https://predictableincome.io/calculators/freelance-income-calculators/project-profitability , https://www.webtoolshq.com/blog/was-your-last-project-actually-profitable , https://www.memtime.com/project-profit-calculator , https://ceocult.com/articles/how-to-pay-quarterly-taxes , https://www.tallyassistant.com/blog/quarterly-estimated-taxes-freelancers-2026
- Shipped: calculator https://sendinvoicefree.com/tools/freelance-project-profitability-calculator/ (cta -> rate-calculator $7, existing wording). Hand check: 1500-100=1400; 1400/50=28/h; 50x40=2000; true profit 1400-2000=-600; margin -40%; fee needed 2100. Build+check pass (108 pages).
- Metrics: none.
- Next: project-profitability guide (post-mortem checklist), pipeline/win-rate guide, estimate/quote mode, professions gutter cleaner, appraiser, court reporter.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-01 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 still open, only comment = domain decision (already applied); config.json unchanged.
- Research (gutter cleaner / appraiser invoices): gutter: one row per service (cleaning per linear ft or per property, downspout clearing, haul-away, repairs separate), property address + service date, state exclusions (guards, major repairs); appraiser: fee tied to assignment type/scope, travel, rush and report delivery as separate lines, file number + property address. Template-vendor sources only, quoted prices not used as claims. Sources: https://www.servicetitan.com/templates/gutter-services/invoice , https://invoicequick.com/invoice-templates/gutter-cleaning-invoice-template , https://www.waffleinvoice.com/blog/how-to-invoice-as-a-gutter-cleaner , https://invoicequick.com/invoice-templates/real-estate-appraiser-invoice-template , https://invoiceblitz.com/property-appraiser-invoice-example
- Shipped: professions https://sendinvoicefree.com/invoice-template/gutter-cleaner/ and https://sendinvoicefree.com/invoice-template/appraiser/. Sample math: gutter 180x1.5=270+6x8=48+25+45=388; appraiser 550+24x0.7=16.8+75+2x60=120=761.80. Build+check pass (110 pages).
- Metrics: none.
- Next: project post-mortem guide, pipeline/win-rate guide, estimate/quote mode, profession court reporter; calculator ~Dec 2-3.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-02 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 still open, no new owner info; config.json unchanged.
- Research (project post-mortems for freelancers): sources agree on comparing original scope/"definition of done" with outcome, estimated vs actual hours, causes of overruns (scope creep, revisions, slow feedback, untracked admin), confirming final payment and written acceptance, and archiving records. Team post-mortem frameworks (Asana, Shopify) need adapting to solo work; several sources are tool vendors, so no stats used. Sources: https://minuteshark.com/how-to-audit-a-project-after-its-done-a-freelancer-post-mortem-guide/ , https://asana.com/resources/project-post-mortem-tips , https://www.shopify.com/partners/blog/9-tips-for-getting-the-most-out-of-post-mortem-meetings , https://solidgigs.com/blog/client-offboarding/ , https://clowd.host/blogs/client-handoff-checklist-freelancers/ , https://en.wikipedia.org/wiki/Postmortem_documentation
- Shipped: guide https://sendinvoicefree.com/guides/freelance-project-post-mortem-checklist/ (~1000 words; links profitability, effective-rate, scope-creep, tax set-aside calculators + 5 guides). Example checked: (1500-100)/50=28/h; 50x40=2000; profit 1500-100-2000=-600 (-40%); fee needed 2100. Build+check pass (111 pages).
- Metrics: none.
- Next: pipeline/win-rate guide, estimate/quote mode, profession court reporter; calculator ~Dec 3-4.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-03 (daily run, cloud)
- Owner info: OWNER_TODO empty; issues #1, #2 open, no new owner info; config.json unchanged.
- Research (hourly-to-annual conversion for freelancers): sources agree standard tools use 2,080 hours (40 x 52), which overstates freelance capacity; billable hours are often cited as roughly 1,000-1,500/year, but these are vendor estimates, so only used as placeholders; unpaid time off should reduce weeks, and gross billings are not take-home (tax separate). Sources: https://everhour.com/calculators/hourly-to-annual-calculator , https://www.getharvest.com/calculators/convert-hourly-to-salary , https://clockify.me/hourly-rate-calculator , https://mentorcruise.com/freelance-rate-calculator/ , https://www.upwork.com/resources/how-to-set-your-freelance-rate , https://financer.com/calculator/hourly-to-salary
- Shipped: calculator https://sendinvoicefree.com/tools/hourly-to-annual-income-calculator/ (cta -> rate-calculator $7, existing wording). Hand check: 50 x 25 x (52-6=46) = 57,500; 50x2080=104,000; gap 46,500; 57,500-4,000=53,500; x0.75=40,125; /12=3,343.75. Build+check pass (112 pages).
- Metrics: none.
- Next: pipeline/win-rate guide, hourly-to-annual guide, estimate/quote mode, profession court reporter.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-04 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open, no new owner info; config.json unchanged.
- Research (billable hours / working weeks): guides cluster at ~20-30 billable hours/week sustainable, ~46-50 working weeks after vacation/holidays/sick days, 60-70% utilization as a rule of thumb; all vendor estimates, used only as hedged benchmarks. Sources: https://solohourly.com/guides/how-many-billable-hours-per-week-is-realistic , https://freelancefigures.com/guides/how-many-billable-hours-in-a-year/ , https://freelanceratecalculator.net/blog/billable-hours-guide/ , https://solidgigs.com/blog/how-to-take-time-off-as-a-freelancer/ , https://www.timetackle.com/how-many-work-weeks-in-a-year/
- Shipped: guide https://sendinvoicefree.com/guides/hourly-rate-to-annual-income-freelancer/ (~920 words; links hourly-to-annual, effective-rate, tax set-aside, hourly-rate calculators + 5 guides). Example checked: 25x46=1150; x50=57,500 vs 104,000 (gap 46,500); 57,500-4,000=53,500 x0.75=40,125 (~3,344/mo); 69,000/1,150=60/h. Build+check pass (113 pages).
- Metrics: none.
- Next: pipeline/win-rate guide, estimate/quote mode, profession court reporter, locksmith/tailor; calculator ~Dec 6-7.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-05 (daily run, cloud)
- Owner info: OWNER_TODO empty; issues #1, #2 open, no new owner info; config.json unchanged.
- Research (proposal win rate / cost of pitching): sources agree win rate = wins / proposals sent and proposals per win = 1/win rate; benchmarks are mostly Upwork-specific vendor figures (e.g. 5-15%, 10-20% claims, Proposify ~20% general sales) and unverified, so not used as claims; our calculator uses placeholder inputs only. Sources: https://www.jobbers.io/the-freelance-proposal-win-rate-calculator-measure-improve-your-success-in-2026/ , https://earnifyhub.com/calculators/proposal-win-rate-value-calculator , https://aiproposer.com/tools/win-rate-calculator , https://www.vortenza.com/tools/upwork-proposal-calculator , https://www.plutio.com/freelancer-magazine/freelance-proposals
- Shipped: calculator https://sendinvoicefree.com/tools/proposal-win-rate-cost-per-win-calculator/ (cta -> client-tracker $12, existing wording). Hand check: 1.5x40+1=61 per proposal; x20=1,220; /3 wins=406.67; win rate 15%; revenue 3x2500=7,500; pitching share 16.27%; break-even 61/2500=2.44%. Build+check pass (114 pages).
- Metrics: none.
- Next: proposal win-rate guide linking it, estimate/quote mode, profession court reporter.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-06 (daily run, cloud)
- Owner info: OWNER_TODO empty; issues #1, #2 open, no new owner info; config.json unchanged.
- Research (proposal win-rate improvement): sources agree on selectivity, personalized opening about the client's problem, short proposals with one clear next step, relevant proof, qualifying budget early, prompt follow-up, and logging 20-30 proposals before judging. Benchmark claims (30-40%, 60%, +20-40% from social proof) are vendor/blog anecdotes, not used as facts. Sources: https://dev.to/aidaserviceasglitch/freelance-proposal-mistakes-that-kill-your-win-rate-and-how-to-fix-each-one-15hi , https://www.goforma.com/business-resources/creating-freelance-proposals-that-win-deals , https://gettti.me/blog/how-to-write-freelance-proposals-that-clients-actually-read , https://www.jobbers.io/the-complete-proposal-win-rate-optimization-guide/ , https://waco3.io/blog/average-rfp-win-rate/
- Shipped: guide https://sendinvoicefree.com/guides/freelance-proposal-win-rate-guide/ (~945 words; links proposal win-rate calculator, effective-rate, deposit, scope-creep, post-mortem guides). Example checked: 1.5x40+1=61; x20=1,220; /3=406.67; break-even 61/2500=2.44%; selective 10x(3x40+1)=1,210; /3=403.33. Build+check pass (115 pages).
- Metrics: none.
- Next: estimate/quote mode, profession court reporter, calculator ~Dec 8-9.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-07 (daily run, cloud)
- Owner info: OWNER_TODO empty; issues #1, #2 open, no new owner info; config.json unchanged.
- Research (court reporter / proofreader invoices): court reporter invoices list proceeding, appearance fee, per-page original vs copy, expedite/realtime add-ons; rates vary and may be capped by courts (vendor sources, ranges not used as claims). Proofreader: word count x per-word rate, rush and extra passes separate; rate sources differ (EFA chart vs vendor guides). Sources: https://readbackhq.com/guides/court-reporter-page-rates/ , https://depostack.com/blog/per-page-rates/ , https://invoicequickly.com/templates/court-reporter-invoice-template , https://www.freelancerates.net/proofreader , https://aviy.ai/blog/proofreader-invoice-template , https://invoiceblitz.com/proofreader-invoice-template
- Shipped: professions https://sendinvoicefree.com/invoice-template/court-reporter/ and https://sendinvoicefree.com/invoice-template/proofreader/. Sample math: court 150+120x4.5=540+120x1.5=180+120x1=120 -> 990; proofreader 40000x0.025=1000+40000x0.005=200+3x40=120+40 -> 1360. Build+check pass (117 pages).
- Metrics: none.
- Next: estimate/quote mode, calculator ~Dec 8-9 (client concentration risk / retainer churn), professions copy editor, transcriptionist.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-08 (daily run, cloud)
- Owner info: OWNER_TODO empty; issues #1, #2 open, no new owner info; config.json unchanged.
- Research (client concentration risk): sources agree share = top client revenue / total revenue; flagged thresholds vary widely (10%, 25-30%, 30-40%, 40-50%), so no single cutoff is claimed. Sources: https://www.klipfolio.com/resources/kpi-examples/saas/customer-concentration , https://joinotto.com/blog/manage-client-concentration-risks-diversify-income , https://www.freeagent.com/us/guides/small-business/customer-concentration/ , https://tool.teamzlab.com/freelance/client-concentration-risk-calculator/ , https://b2blauncher.com/ep401/
- Shipped: calculator https://sendinvoicefree.com/tools/client-concentration-risk-calculator/ (cta -> client-tracker $12, existing wording). Hand check: total 8,000; share 3000/8000=37.5%; others 5,000 vs costs 6,000 -> gap 1,000; 9,000/1,000=9 months. Build+check pass (118 pages).
- Metrics: none.
- Next: client concentration guide linking it, estimate/quote mode, professions transcriptionist, copy editor, paralegal.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-09 (daily run, cloud)
- Owner info: OWNER_TODO empty; issues #1, #2 open, no new owner info; config.json unchanged.
- Research (diversifying away from one client): sources agree on measuring top-client share, diversifying while the big client still pays, re-engaging past clients/referrals, growing small accounts, and holding a cash reserve; thresholds disagree (15-50%), so none claimed as fact. Sources: https://solofinancestack.com/financial-os/client-concentration-risk-for-freelancers , https://solofinancestack.com/financial-os/revenue-diversification-for-freelancers , https://duedropin.com/blog/when-one-client-is-40-of-your-revenue-the-quiet-risk-and-how-to-diversify/ , https://gruv.ai/blog/ways-to-diversify-freelance-income , https://solidgigs.com/blog/building-a-smarter-freelance-income-strategy-through-better-financial-decisions/
- Shipped: guide https://sendinvoicefree.com/guides/client-concentration-risk-freelancers-guide/ (~900 words; links concentration, emergency fund, how-many-clients calculators + 5 guides). Example checked: 3000/8000=37.5%; 5000 vs 6000 costs -> 1,000 gap; 9000/1000=9 months. Build+check pass (119 pages).
- Metrics: none.
- Next: estimate/quote mode, professions transcriptionist, copy editor, paralegal; calculator ~Dec 11-12.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-10 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open, no new owner info; config.json unchanged.
- Research (transcription / copyediting rates): transcription rates cluster ~$0.75-2.50 per audio minute, legal higher, with surcharges for difficult audio, extra speakers, rush; per-minute is not hourly pay (typical ~3:1 typing ratio). EFA chart gives median ranges per word/hour/page and says it neither sets rates nor advises; secondary sources disagree, so no rates claimed as fact. Sources: https://www.freelancerates.net/transcriptionist , https://sonix.ai/how-much-does-transcription-cost , https://designrr.io/what-should-you-pay-for-transcription/ , https://www.the-efa.org/rates/ , https://www.ma-editorial.com/post/copy-editing-prices
- Shipped: professions https://sendinvoicefree.com/invoice-template/transcriptionist/ and https://sendinvoicefree.com/invoice-template/copy-editor/. Sample math: transcription 120x1.5=180 + 120x0.25=30 + 30x0.75=22.5 + 120x0.1=12 -> 244.50; copy editor 60000x0.03=1800 + 60000x0.005=300 + 4x45=180 + 60 -> 2,340. Build+check pass (121 pages).
- Metrics: none.
- Next: estimate/quote mode, paralegal profession, calculator ~Dec 11-12 (revenue-per-client / cash runway), transcription-rates guide.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-11 (daily run, cloud)
- Owner info: OWNER_TODO empty; issues #1, #2 open, no new owner info; config.json unchanged.
- Research (freelancer utilization rate): formula = billable hours / hours worked (some use available hours); agency benchmarks quoted 70-80%, solo-specific sources 55-75%, all vendor sources so not used as claims; very high utilization can mean sales/admin/rest squeezed. Sources: https://www.getharvest.com/calculators/utilization-rate-calculator-for-freelancers , https://everhour.com/calculators/utilization-rate-calculator-for-freelancers , https://toggl.com/resources/billable-utilization/ , https://dev.to/landolio/the-freelance-utilisation-trap-why-working-more-hours-is-making-your-business-worse-4pp8 , https://asana.com/resources/utilization-rate.md
- Shipped: calculator https://sendinvoicefree.com/tools/freelance-utilization-rate-calculator/ (cta -> rate-calculator $7, existing wording). Hand check: 26/40=65%; 26x60=1,560; /40=39/h; goal 2,000/26=76.92/h; 2,000/60=33.3 h -> 83.3% utilization. Build+check pass (122 pages).
- Metrics: none.
- Next: utilization-rate guide linking it, estimate/quote mode, professions paralegal, translator.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-12 (daily run, cloud)
- Owner info: OWNER_TODO empty; issues #1, #2 open, no new owner info; config.json unchanged.
- Research (raising utilization): sources agree on tracking non-billable time honestly, cutting/automating admin, batching (shifts rather than removes hours), fixing pipeline, and that benchmarks differ (50-65% solo vs 60-80% / 70-85% broader); not used as facts. Source: https://www.getharvest.com/calculators/utilization-rate-calculator-for-freelancers , https://aviy.ai/blog/utilization-rate-calculator , https://freelancepricing.com/utilization-rate-calculator , https://stringtoolsapp.com/blog/billable-hours-utilisation , https://en.wikipedia.org/wiki/Utilization_rate
- Shipped: guide https://sendinvoicefree.com/guides/freelance-utilization-rate-guide/ (~850 words; links utilization, effective-rate, proposal win-rate, salary-to-rate calculators + 4 guides). Example checked: 26/40=65%; 26x60=1,560; /40=39; goal 2,000/60=33.3h=83.3%; 1,840h x 55%=1,012, x65%=1,196, +184h x 60=11,040. Build+check pass (123 pages).
- Metrics: none.
- Next: estimate/quote mode, professions paralegal, translator, transcription pricing guide, calculator ~Dec 14.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-13 (daily run, cloud)
- Owner info: OWNER_TODO empty; issues #1, #2 open, no new owner info; config.json unchanged.
- Research (paralegal / interpreter invoicing; translator already existed): sources (vendor blogs) agree paralegal invoices need matter reference, dated task descriptions with time, flat fees noting scope, separate expenses; retainer/trust handling varies by jurisdiction so only hedged. Translator pages mention minimum fees and 20-50% rush surcharges (vendor figures, not used as facts). Sources: https://invoiceblitz.com/paralegal-invoice-items , https://voiceprice.byalif.app/blog/paralegal-invoice-guide/ , https://invoize.app/invoice-templates/paralegal-invoice-template/ , https://invoicequickly.com/blog/how-to-invoice-translator , https://aviy.ai/blog/translator-invoice-template
- Shipped: professions https://sendinvoicefree.com/invoice-template/paralegal/ and https://sendinvoicefree.com/invoice-template/interpreter/ (translator slug already existed, swapped for interpreter). Sample math: paralegal 6x45=270 + 4x50=200 + 120 + 38 -> 628; interpreter 3x60=180 + 1x60=60 + 1.5x30=45 + 24x0.7=16.80 -> 301.80. Build+check pass (125 pages).
- Metrics: none.
- Next: estimate/quote mode, transcription pricing guide, calculator ~Dec 14, professions court-interpreter-adjacent / sign language interpreter, notary guide.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-14 (daily run, cloud)
- Owner info: OWNER_TODO empty; issues #1, #2 open, no new owner info; config.json unchanged.
- Research (invoice payment terms vs real days-to-pay): vendor blogs report Net 30 invoices actually paid in roughly 33-47 days (Tofu median 34, eOneBill 33, Billbooks 47.2); sources are commercial and unverified, so only mentioned as "vendor figures vary" in the FAQ. Savings-set-aside calculators (fastlancer, econkit, rize) list retirement 10-20% of income; not used as facts. Sources: https://tofu.com/blog/invoice-payment-terms , https://www.billbooks.com/blog/invoice-payment-terms/ , https://www.eonebill.ai/blog/freelancer-payment-terms , https://www.fastlancer.org/en/freelancer-savings-calculator , https://rize.io/tools/rate-calculator
- Shipped: calculator https://sendinvoicefree.com/tools/invoice-payment-delay-cash-flow-calculator/ (cta -> budget-planner $12, existing wording). Hand check: 6000/30=200/day; x45=9,000 outstanding; x30=6,000; extra 3,000; costs 4000/30=133.33/day -> 22.5 days; 9000/4000=2.25 months. Build+check pass (126 pages).
- Metrics: none.
- Next: payment-delay guide linking it, estimate/quote mode, professions sign-language interpreter, process server.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-15 (daily run, cloud)
- Owner info: OWNER_TODO empty; issues #1, #2 open, no new owner info; config.json unchanged.
- Research (slow-paying clients / cash flow): runway = available cash (excl. tax money) / monthly baseline expenses, targets vary 1-6 months by source (rules of thumb); sources suggest deposits, Net 15, reminders, late-fee clause, pricing float into rate for long terms. A "39-day average" via Jobbers/Nimble Lancer is secondary and not used as a claim. Sources: https://nimblelancer.com/cash-flow-problems/ , https://www.selfemployed.com/slow-months-for-freelancers/ , https://www.cashflowcalendar.app/blog/feast-or-famine-freelance-cycle , https://invoicegeneratorpro.io/freelancer-cash-flow-guide/
- Shipped: guide https://sendinvoicefree.com/guides/invoice-payment-delay-cash-flow-guide/ (~900 words; links the payment-delay calculator + 8 other pages). Example checked: 6000/30=200/day; x45=9,000; x30=6,000; extra 3,000; 4000/30=133.33 -> 22.5 days. Build+check pass (127 pages).
- Metrics: none.
- Next: estimate/quote mode, professions sign-language interpreter + process server, calculator ~Dec 17.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-16 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open (1 comment, no new config info); config.json unchanged.
- Research (process server / sign language interpreter billing): process-server pages (marketing, vary widely) describe base serve with included attempts, $20-50 extra attempts, rush as flat or surcharge, mileage ~$0.50-0.70 outside territory. Interpreter sources: two-hour minimums and 24-48h cancellation windows common, early-dismissal policy differs; not stated as facts. Sources: https://getwhattocharge.com/guides/process-server-fees , https://servecircuit.com/blog/how-much-does-process-server-cost/ , https://www.deafhh.org/interpreter-info , https://www.vitalsignsinterpreting.com/pricing , https://www.signlanguagestudiosllc.com/interpreter-rates-and-policies
- Shipped: professions https://sendinvoicefree.com/invoice-template/sign-language-interpreter/ and https://sendinvoicefree.com/invoice-template/process-server/. Sample math: interpreter 2x65=130 + 0.5x65=32.5 + 1x30=30 + 20x0.7=14 -> 206.50; process server 75 + 2x30=60 + 100 + 30x0.6=18 -> 253. Build+check pass (129 pages).
- Metrics: none.
- Next: estimate/quote mode, calculator ~Dec 17, transcription pricing guide.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-17 (daily run, cloud)
- Owner info: OWNER_TODO empty; no new owner info; config.json unchanged.
- Research (rate increases): sources agree break-even lost share = 1 - old/new rate (10% raise ~9.1%, 20% ~16.7%, 25% ~20%); vendor blogs suggest 10-15% yearly raises and 30-60 days notice for existing clients (vendor opinions, hedged in FAQ). Sources: https://tidytools.net/freelancer/freelance-rate-increase-calculator , https://econkit.com/blog/raise-your-freelance-rate-2026/ , https://mathbehind.com/blog/how-to-raise-your-freelance-rates-without-losing-clients
- Shipped: calculator https://sendinvoicefree.com/tools/freelance-rate-increase-calculator/ (cta -> rate-calculator $7, existing wording). Hand check: 60*1.15=69; break-even 1-60/69=13.04%; 6000/69=86.96 h; 5% loss -> 69*95=6,555, +555. Build+check pass (130 pages).
- Metrics: none.
- Next: rate-increase guide linking it, estimate/quote mode, transcription pricing guide.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-18 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 still open, no new config info; config.json unchanged.
- Research (rate-increase notice): sources suggest 30 days minimum notice, 60-90 for retainers; send as standalone email; none quantify break-even (our own arithmetic). Sources: https://solidgigs.com/blog/how-to-raise-your-freelance-rates/ , https://www.flexjobs.com/blog/post/how-to-raise-your-freelance-rates , https://blog.bloom.io/price-increase-letter/ , https://twine.net/blog/how-to-raise-your-rates
- Shipped: guide https://sendinvoicefree.com/guides/rate-increase-email-template-existing-clients/ (~1030 words, links the rate-increase calculator). Math check: 1-60/69=13.04%. Build+check pass (131 pages).
- Metrics: none.
- Next: estimate/quote mode, transcription pricing guide, new professions or calculator ~Dec 20.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-19 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open, no new config info; config.json unchanged.
- Research (upholstery / event DJ invoicing): vendor sources agree labor and fabric are itemized separately, deposits roughly 25-50%, pickup/delivery as own line, DJ overtime rate and travel (flat or per-mile) agreed in advance; numbers vary widely and are vendor pages, so no rates claimed as fact. Sources: https://stitchdesk.com/upholstery-deposit-policy-guide , https://invoicemama.com/invoice-template/upholstery , https://aviy.ai/blog/dj-invoice-template , https://www.prontoinvoice.com/blog/dj-invoice-template-and-event-planner-invoice-guide-billing-for-events-and-entertainment/
- Shipped: professions https://sendinvoicefree.com/invoice-template/upholsterer/ and https://sendinvoicefree.com/invoice-template/event-dj/. Sample math: upholsterer 4x85=340 + 6x28=168 + 60 + 75 -> 643; DJ 4x150=600 + 225 + 200 + 40x0.7=28 -> 1,053. Build+check pass (133 pages).
- Metrics: none.
- Next: estimate/quote mode, transcription pricing guide, calculator ~Dec 20-21.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-20 (daily run, cloud)
- Owner info: OWNER_TODO empty; issues #1, #2 open, no new owner info; config.json unchanged.
- Research (billable hours needed / fixed vs hourly): sources agree hours needed = income goal / rate, spread over real working weeks after time off; non-billable allowances quoted ~15-30% (vendor figures, hedged in FAQ as 15-40% rough range); fixed-vs-hourly break-even = fixed price / rate, 10-20% scope buffers suggested (not used as facts). Sources: https://www.getharvest.com/calculators/billable-hours-calculator-for-freelancers , https://freelancercalculator.com/billable-hours-calculator/ , https://www.selfemployedcalculator.com/calculators/billable-hours-calculator , https://www.freelancemath.com/tools/hourly-vs-project-rate , https://scopeandbill.com/tools/fixed-price-calculator/
- Shipped: calculator https://sendinvoicefree.com/tools/billable-hours-needed-calculator/ (cta -> rate-calculator $7, existing wording). Hand check: 80000/60=1,333.33 h; /46 weeks=28.99/wk; 46x40=1,840 h; x70%=1,288 h; x60=77,280; shortfall 2,720; 80000/1288=62.11/h; 1333.33/1840=72.5%. Build+check pass (134 pages).
- Metrics: none.
- Next: billable-hours guide linking it, estimate/quote mode, transcription pricing guide, professions sign painter / piano tuner.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-21 (daily run, cloud)
- Owner info: OWNER_TODO empty; issues #1, #2 open, no new config info; config.json unchanged.
- Research (realistic billable hours, fixed-price effective rate): sources (vendor blogs, rules of thumb) suggest ~20-30 billable hours per 40-hour week; fixed-price effective rate drifts from target by widely varying amounts, so none used as fact; ±20% estimate rule only mentioned as a rule of thumb. Sources: https://solohourly.com/guides/how-many-billable-hours-per-week-is-realistic , https://www.freeratesuite.com/guides/billable-hours-guide.html , https://pomlo.app/articles/effective-hourly-rate-fixed-price-work , https://solohourly.com/guides/fixed-vs-hourly-pricing
- Shipped: guide https://sendinvoicefree.com/guides/how-many-billable-hours-per-week-freelancer/ (~1000 words, links billable-hours and rate-increase calculators). Math check: 80000/60=1,333; 1840x70%=1,288; gap 45h/2,720; 3000/65=46.15 (23% below 60). Build+check pass (135 pages).
- Metrics: none.
- Next: estimate/quote mode, transcription pricing guide, professions sign painter / piano tuner, calculator ~Dec 23.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-22 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open (1 comment, no new config info); config.json unchanged.
- Research (piano tuner / sign painter invoicing): sources agree on itemizing tuning, pitch raise, repairs, travel (flat or per-mile, state where it starts), recording make/model/serial and a next-tuning date; sign invoices split design, labor, materials, install, with deposits ~25-50% credited on the final invoice (vendor pages; sample prices are illustrative only, not used as market rates). Sources: https://invoiceno.com/invoice/piano-tuner , https://www.billbooks.com/invoice-templates/piano-tuning-invoice-template , https://www.freeinvoicestemplate.com/2026/07/free-sign-painting-invoice-template.html , https://invoiceno.com/invoice/sign-maker , https://printerflo.com/templates/sign-shop-invoice/
- Shipped: professions https://sendinvoicefree.com/invoice-template/piano-tuner/ and https://sendinvoicefree.com/invoice-template/sign-painter/. Sample math: piano 120+80+60+20x0.7=14 -> 274; sign 3x60=180 + 8x55=440 + 140 + 2x75=150 -> 910. Build+check pass (140 pages).
- Metrics: none.
- Next: estimate/quote mode, transcription pricing guide, calculator ~Dec 23-24.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-23 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open (1 comment, no new config info); config.json unchanged.
- Research (fixed vs hourly break-even): tools agree effective rate = price / actual hours and break-even hours = price / hourly rate; one example 3,200 over 40h = 80/h, break-even at 95/h ~33.7h; buffers of ~20% shown in vendor examples (only hedged 10-20% rule of thumb used). Sources: https://www.freelancemath.com/tools/hourly-vs-project-rate , https://101calculators.com/freelance-project-rate , https://www.ultimatefinancecalculator.com/calculators/flat-fee-vs-hourly-fee-comparison-calculator/ , https://github.com/clearbriefstudios/fixed-price-bid-risk
- Shipped: calculator https://sendinvoicefree.com/tools/fixed-price-vs-hourly-break-even-calculator/ (cta -> rate-calculator $7, existing wording). Hand check: 3200/80=40h break-even; 3200/45=71.11/h; hourly 45x80=3,600, diff -400; 36x80=2,880, cushion 40/36-1=11.1%; 3200/36=88.89. Build+check pass (141 pages).
- Metrics: none.
- Next: fixed-vs-hourly guide linking it, estimate/quote mode, transcription pricing guide, professions.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-24 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open (1 comment, no new config info); config.json unchanged.
- Research (fixed vs hourly decision): sources agree fixed price suits firm scope (deliverables, exclusions, revision caps, change orders), hourly suits undefined work; hybrid, paid discovery and milestones as middle options (vendor/freelancer blogs, anecdotal). Sources: https://www.index.dev/blog/freelance-pricing-hourly-vs-fixed , https://dev.to/karactiftech/hourly-or-fixed-price-choosing-the-billing-model-that-fits-the-client-4444 , https://payodin.com/blog/fixed-price-vs-hourly-freelance/ , https://www.freelanceworktools.com/guides/hourly-rate-vs-project-pricing
- Shipped: guide https://sendinvoicefree.com/guides/fixed-price-vs-hourly-when-to-quote-freelance/ (~920 words, links break-even + project price calculators). Math check: 3200/40=80; 3200/36=88.89; 3200/45=71.11; 45x80=3,600.
- Metrics: none.
- Next: estimate/quote mode, transcription pricing guide, professions, calculator ~Dec 26.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-25 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open (no new config info); config.json unchanged.
- Research (chimney sweep / home staging invoicing): sources (vendor template pages) agree inspection level and cleaning are listed separately, cap/parts separate, prices vary widely (not used as market facts); staging invoices keep service fees apart from monthly furniture rental (rental start/term/extension rate stated), tax treatment may differ so hedged "check local rules". Sources: https://invoicequick.com/invoice-templates/chimney-sweep-invoice-template , https://www.waffleinvoice.com/blog/how-to-invoice-as-a-chimney-sweep , https://www.virtualstaging.art/articles/creating-home-staging-invoice , https://invoicequick.com/invoice-templates/home-staging-invoice-template , https://invoicequickly.com/templates/home-staging-invoice-template
- Shipped: professions https://sendinvoicefree.com/invoice-template/chimney-sweep/ and https://sendinvoicefree.com/invoice-template/home-stager/. Sample math: chimney 200+100+250+25 -> 575; stager 250 + 6x75=450 + 3x800=2,400 + 300 -> 3,400. Build+check pass (144 pages).
- Metrics: none.
- Next: estimate/quote mode, transcription pricing guide, calculator ~Dec 26-27.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-26 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open (1 comment, no new config info); config.json unchanged.
- Research (travel time / mileage billing): sources (vendor blogs) agree travel is its own invoice line, agreed in writing beforehand, with full rate, reduced (often half) rate, capped hours or folded-in fee as options; IRS 2026 business mileage 72.5c, raised to 76c from July 1 (only referenced as "check irs.gov", placeholder 0.70 used). Sources: https://www.irs.gov/tax-professionals/standard-mileage-rates , https://www.irs.gov/newsroom/irs-sets-2026-business-standard-mileage-rate-at-725-cents-per-mile-up-25-cents , https://dev.to/d3bd863b497b/how-much-to-charge-clients-for-travel-time-107 , https://www.invoala.com/blog/how-much-to-charge-clients-travel-time , https://docrove.com/guides/invoice-for-mileage
- Shipped: calculator https://sendinvoicefree.com/tools/travel-time-mileage-charge-calculator/ (cta -> rate-calculator $7, existing wording). Hand check: 4x60/60=4h; 4x80x0.5=160; 4x30x0.70=84; total 244; per trip 61; full-rate time 320, waived 160; 244/1200=20.3%. Build+check pass (145 pages).
- Metrics: none.
- Next: travel-time billing guide linking it, estimate/quote mode, transcription guide, professions pest control / personal shopper.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-27 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open (no new config info); config.json unchanged.
- Research (travel billing clauses): sources agree travel terms should be in the quote/contract before the trip; options are full, half rate, capped; expenses itemized separately; define start point. Samples are templates/blogs, not legal advice. Sources: https://www.invoala.com/blog/how-much-to-charge-clients-travel-time , https://www.stefanpalios.com/blog/9-freelance-contract-clauses-that-keep-you-protected-and-paid-on-time , https://www.lawinsider.com/clause/billing-for-travel-time
- Shipped: guide https://sendinvoicefree.com/guides/how-to-bill-clients-for-travel-time-and-mileage/ (~975 words, links travel calculator, HVAC + locksmith templates). Math check: 4x80min=5.33h x45=240; 200mi x0.70=140; total 380 (95/trip); full rate 480. Build+check pass.
- Metrics: none.
- Next: estimate/quote mode, transcription pricing guide, professions pest control / personal shopper, calculator ~Dec 29.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-28 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open (no new config info); config.json unchanged.
- Research (pest control / personal shopper invoicing): sources (vendor templates) agree on naming plan + visit number, one visit per line, add-ons separate, callbacks as zero-charge lines; personal shopper templates separate styling fees, product cost, delivery, rush fees; one fee model per client. Sample prices vary, used as examples only. Sources: https://www.getjobber.com/free-tools/invoice-generator/pest-control/ , https://billia.app/invoice-template/pest-control/ , https://invoiceflint.com/invoice-templates/pest-control , https://www.freeinvoicestemplate.com/2026/06/free-personal-shopper-invoice-template.html , https://fileit.com/esign-templates/personal-shopper-agreement
- Shipped: professions https://sendinvoicefree.com/invoice-template/pest-control/ and https://sendinvoicefree.com/invoice-template/personal-shopper/. Sample math: pest 85+140+110+4x15=60 -> 395; shopper 90+3x75=225+420+25 -> 760. Build+check pass (148 pages).
- Metrics: none.
- Next: estimate/quote mode, transcription pricing guide, calculator ~Dec 29.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-29 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open (no new config info); config.json unchanged.
- Research (invoice discount/tax/deposit order): tools commonly apply discount to subtotal, then tax to the discounted amount, then subtract deposit; a deposit calculator example is 750 deposit / 1,750 balance on 2,500; one vendor suggests 25-50% deposits (vendor opinion, hedged). No authoritative standard for ordering found. Sources: https://www.invoicemyclients.com/tools/deposit-calculator , https://invoicetools.com/invoice-calculator/ , https://calcaholic.com/invoice-calculator/ , https://netduecalculator.com/
- Shipped: calculator https://sendinvoicefree.com/tools/invoice-deposit-balance-due-calculator/ (cta -> freelancer-kit $12, existing wording). Hand check: 2500x10%=250 -> 2250; tax 8% = 180 -> 2430; +100 expenses = 2530; deposit 30% = 759; balance 1771. Build+check pass (149 pages).
- Metrics: none.
- Next: guide on deposit/balance invoicing order linking it, estimate/quote mode, transcription pricing guide, professions mobile detailer / handyman.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-30 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open (no new config info); config.json unchanged.
- Research (deposit on final invoice): vendor help pages/forums agree the final invoice should show total, deposit applied as its own line, then balance due; log the deposit before generating the final invoice; common mistake is tax computed only on the balance; tax on deposits varies by jurisdiction (hedged, no authority source found). Sources: https://help.synkedup.com/en/articles/15122207-where-does-my-customer-s-deposit-show-up-and-where-it-doesn-t , https://community.shopify.com/t/sales-tax-after-previous-deposit-collected/330896 , https://support.taxcloud.com/article/317-managing-invoices-with-multiple-payments-in-quickbooks-real-time-integration , https://www.sumup.com/en-us/invoices/invoicing-essentials/how-to-invoice-with-a-deposit/
- Shipped: guide https://sendinvoicefree.com/guides/how-to-show-deposit-on-final-invoice/ (~960 words, links deposit calculator, numbering, net-30 and deposit guides). Math check: 2500x10%=250 -> 2250; tax 180; +100 = 2530; deposit 30% = 759; balance 1771. Build+check pass.
- Metrics: none.
- Next: estimate/quote mode, transcription pricing guide, professions mobile detailer / handyman, calculator ~Dec 31-Jan 1.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2026-12-31 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open (1 comment, no new config info); config.json unchanged.
- Research (handyman / mobile detailing invoicing): vendor pages agree minimum service call and materials are separate lines, detailing packages/add-ons/travel fee on separate lines; figures (markups, fees) come from single vendors, not used as market facts. Sources: https://invoicesonic.com/blog/how-to-invoice-handyman-work , https://invoicequickly.com/templates/handyman-invoice-template , https://www.zarla.com/guides/car-detailing-invoice-template , https://gloinvoice.com/invoice-template-for/mobile-detailers
- Note: handyman profession already existed (backlog was stale), so shipped junk-removal instead.
- Shipped: professions https://sendinvoicefree.com/invoice-template/junk-removal/ and https://sendinvoicefree.com/invoice-template/mobile-detailer/. Sample math: junk 280+2x35+45+60 -> 455; detailer 220+40+30+25 -> 315. Build+check pass (78 professions).
- Metrics: none.
- Next: estimate/quote mode, transcription pricing guide, calculator ~Jan 1-2, professions (gardener, tow truck, welder).
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2027-01-01 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open (no new config info); config.json unchanged.
- Research (payment processing fees on invoices): sources agree fees are charged to the recipient, freelancers either absorb, add a disclosed fee line or build into rates; surcharge legality varies (single-blog claims, hedged "check local rules"); rates in sources differ and change, used only as placeholders (2.9% + 0.30). Sources: https://firstcallvisibility.com/blog/who-pays-payment-processing-fee-freelancer-or-client , https://freelancertools.org/blog/stripe-vs-paypal-vs-wise-vs-direct-deposit-freelancers-2026 , https://www.followio.app/blog/stripe-vs-paypal-fees-freelancers-comparison
- Shipped: calculator https://sendinvoicefree.com/tools/payment-processing-fee-calculator/ (cta -> freelancer-kit $12, existing wording). Hand check: 1000 absorbed at 2.9%+0.30 = 29.30 fee, receive 970.70; gross-up (1000+0.30)/0.971 = 1030.175 -> 1,030.18, fee line 30.18; 24 payments x 29.30 = 703.20. Build+check pass (83 pages).
- Metrics: none.
- Next: guide on passing on / handling processing fees linking it, estimate/quote mode, transcription guide, professions welder / tow truck / gardener.
- IndexNow: handled by .github/workflows/indexnow.yml on push.

## 2027-01-02 (daily run, cloud)
- Owner info: OWNER_TODO empty; issue #1 open (no new config info); config.json unchanged.
- Research (surcharging card fees): vendor blogs agree a fee is usually OK only if disclosed up front and as its own line; some US states restrict/prohibit surcharges, card networks set conditions, debit often excluded; sources conflict on details, so guide only says "check your processor and local rules". Sources: https://www.ignitionapp.com/blog/passing-on-credit-card-fees-to-customers , https://www.invoiceowl.com/blog/can-you-charge-a-credit-card-fee/ , https://firstcallvisibility.com/blog/who-pays-payment-processing-fee-freelancer-or-client
- Shipped: guide https://sendinvoicefree.com/guides/how-to-handle-payment-processing-fees-on-invoices/ (~910 words, links processing fee calculator + payment terms guide). Math check: 1000x2.9%+0.30=29.30 -> 970.70; gross-up 1000.30/0.971=1030.175 -> 1,030.18; 24x29.30=703.20; $50 -> 1.75 (3.5%); $200 -> 6.10. Build+check pass (84 pages).
- Metrics: none.
- Next: estimate/quote mode, transcription pricing guide, professions welder / tow truck / gardener, calculator ~Jan 3-4.
- IndexNow: handled by .github/workflows/indexnow.yml on push.
