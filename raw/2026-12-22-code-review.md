# Source and operations record | 2026-12-22

Source: [zyne.store at 4b5b4c2](https://github.com/az4mary/zyne.store/tree/4b5b4c22dd4c853f61c4dc8aec4f6c1860d24141/projects/zyne-homepage). Paths relative to that project unless prefixed repo:. Uncommitted work excluded from this baseline. Native reviewers inspected source without changing it. No local production build performed.

| Reviewer | Observation | Where to challenge it |
| --- | --- | --- |
| Halley | Build-time templates, catalog and route ownership, replacement-based homepage enhancements, unsupported property dispatch risk | src/render-prd-1-2a.js:34-51; scripts/generate-routes.mjs:207-324; scripts/generate-property-route.mjs:52-62 |
| Schrodinger | 7 delivery families, 17 references, 16 distinct catalog records with finite USD prices and configured live checkout links. Isolated simulated-node formatting reproduced invalid summary values in en-US, ar-SA, es-MX, fr-CA, de-DE. Date-only display varied between Chicago and Riyadh. Not browser or payment proof. | src/data/products.js:129-137; scripts/templates/template-custom-delivery.mjs:23-33,118-172 |
| Wegener | 18 tracked repair variants; sorted property image selection; publication filters; late property outputs | scripts/templates/template-repair-schedule.mjs:25-45; scripts/generate-property-route.mjs:7-62; repo:.github/workflows/zyne-homepage-pages.yml:3-95 |
| Coordinator | Reconciled lifecycle dispute: validation 1.2a absent from build string but present in prebuild. Property and buy generators rerun after SEO and validation via postbuild. | package.json:8-16; [npm lifecycle](https://docs.npmjs.com/cli/v11/using-npm/scripts/); [HTTP sample](2026-12-22-route-survey.md) |

GitHub CLI read: `gh run list --workflow zyne-homepage-pages.yml --limit 3 --json databaseId,status,conclusion,headSha,event,createdAt`. Three completed successful pushes returned, newest first: [34616443978](https://github.com/az4mary/zyne.store/actions/runs/34616443978) at 1e954a4, 34615884577 at 7cda621, 34614778356 at 9da2e6e. This is workflow history, not proof that every byte served today came from a particular commit.

Additional trace points: scripts/generate-legal-layer.mjs:177-188 rewrites existing footers; scripts/generate-seo-layer.mjs:58-110 adds tags by string presence and generates sitemap; scripts/validate-seo-layer.mjs:8-21 is a limited required set. Compare final output, not only validators. The earlier handbook assumption that every route inherits main.css directly is not supported by either bespoke template.

Coordinator follow-up: parsed the live /delivery/custom/ initial response in memory. Two summary rate nodes had identical text; both failed Number.isFinite(Number(text)). The source contained formatNumber(node.textContent, currency), two delivery-date nodes and three identical configured checkout hrefs. This narrows the fault without running page scripts. Values omitted. No transaction tested.

Ampere independently exercised the draft on private billing and a docs-only release. The reader reached HOLD and NEED EVIDENCE respectively and identified missing containment, provenance and closure criteria. The consultation contract incorporates those recommendations.

## In-memory reproduction: final writer

Coordinator executed the reviewed project modules in Node 22 with a process-local in-memory dist. The three property routes only were generated. The SEO warning for absent non-property keyword routes was expected in this subset. Full npm, CI and browser behavior are outside this test.

Stage | Routes with og:image | Twitter image | Breadcrumb | Investment canonical
--- | --- | --- | --- | ---
Initial generators | 1/3 | 0/3 | 0/3 | site root
After SEO | 3/3 | 3/3 | 3/3 | site root
After second generator pass | 1/3 | 0/3 | 0/3 | site root

All assertions passed. The lifecycle defect is reproducible independently from the data default. The live sample matches this signature; exact origin of deployed bytes was not independently attested. For reproduction use a disposable authorized source checkout at the pinned revision, projects/zyne-homepage working directory, fresh Node ES module process. The harness intercepts specific filesystem methods, not arbitrary code or newly changed generators. Review before running against any other revision.

```js
import fs from 'node:fs/promises';
import {syncBuiltinESMExports} from 'node:module';
import {join,sep} from 'node:path';
import assert from 'node:assert/strict';
const output = new Map();
const read=fs.readFile, list=fs.readdir;
fs.mkdir=async()=>{};
fs.writeFile=async(p,s)=>{assert(p.startsWith('dist'+sep));output.set(p,s)};
fs.readFile=async(p,...rest)=>output.has(p)?output.get(p):read(p,...rest);
fs.readdir=async(p,...rest)=>{
 if(p!=='dist'&&!p.startsWith('dist'+sep))return list(p,...rest);
 const names=new Set([...output.keys()].filter(x=>x.startsWith(p+sep)).map(x=>x.slice(p.length+1).split(sep)[0]));
 return [...names].map(name=>({name,isDirectory:()=>!output.has(join(p,name))}));
};
syncBuiltinESMExports();
const stage=async label=>{
 for(const script of ['property','buy'])await import('./scripts/generate-'+script+'-route.mjs?'+label);
};
const stats=()=>[...output].filter(([p])=>p.endsWith('.html')).map(([p,s])=>[p,+s.includes('og:image'),+s.includes('twitter:image'),+s.includes('BreadcrumbList'),s.match(/<link rel="canonical"[^>]+>/)?.[0]]);
await stage('initial');
const initial=stats();
await import('./scripts/generate-seo-layer.mjs');
const seo=stats();
await stage('post');
const after=stats();
console.log({initial,seo,after});
assert.equal(after.length,3);
assert.deepEqual(initial,after);
assert(seo.every(row=>row[1]&&row[2]&&row[3]));
assert(after.every(row=>!row[2]&&!row[3]));
```

## Localization coverage probe

Node imported the actual custom template and language packs. All 29 unique data-i18n keys in the initial markup had truthy values in en, ar, es and fr. This says nothing about unmarked strings or suitability of a translation. Shared pieces included SAR and the equals sign; "Total" can legitimately be the same in French or Spanish. A same-as-English check alone would produce false alarms. With a UTC-midnight test instant the en-CA calendar day differed by one in Chicago versus Riyadh and UTC. Intl produced language-specific separators and currency placement across ar-SA, en-US, es-MX, fr-CA and de-DE. No browser glyph test was done.

```js
import {customDeliveryLocales as packs} from './src/data/custom-delivery-locales.js';
import {renderCustomDeliveryPage} from './scripts/templates/template-custom-delivery.mjs';
const h=renderCustomDeliveryPage();
const keys=new Set([...h.matchAll(/data-i18n="([^"]+)"/g)].map(x=>x[1]));
for(const [locale,pack] of Object.entries(packs)){
const missing=[...keys].filter(k=>!pack[k]);
console.log(locale,keys.size,'missing',missing,'same-as-en',locale==='en'?[]:[...keys].filter(k=>pack[k]===packs.en[k]));
}
const date=new Date('2026-08-04T00:00:00Z');
for(const timeZone of ['America/Chicago','Asia/Riyadh','UTC']) console.log(timeZone,new Intl.DateTimeFormat('en-CA',{timeZone,dateStyle:'long'}).format(date));
for(const locale of ['ar-SA','en-US','es-MX','fr-CA','de-DE'])console.log(locale,new Intl.NumberFormat(locale,{style:'currency',currency:'SAR'}).format(115),new Intl.NumberFormat(locale,{style:'currency',currency:'USD'}).format(115/3.75));
```

Further independent reviewers: Nietzsche examined the documented CLI contract; Fermat reviewed product help; James proposed final artifact and accessibility negative controls; Noether reviewed monetary and language invariants. Their proposed remedies are not executed production patches. See [research workflow](../deliverables/research-briefs.md), [release controls](../wiki/release-and-triage.md) and [merchant decision](../wiki/invoice-localization.md).
