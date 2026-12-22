# Public route survey | 2026-12-22

Read-only GET of https://zyne.store/sitemap.xml and its 41 same-origin entries. Observed from one network with Node 22, not a rendering engine. Counts match the source patterns below, not a semantic HTML parser or structured-data eligibility test. A markup count can include hidden or duplicated responsive content. "check" means inspect manually; the investment canonical value was https://zyne.store without the route. Breadcrumb is a substring flag. LD is JSON parseable/total scripts matched.

Route | HTTP | H1 | Canonicals | Target | OG images | Twitter images | Breadcrumb | LD
--- | --- | --- | --- | --- | --- | --- | --- | ---
/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/build-my-brand/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/convert-more-clients/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/cookie-policy/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/delivery/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/delivery/custom/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/grow-my-visibility/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/homedetail/7101-wendemere-st-houston-tx-77088/ | 200 | 1 | 1 | self | 1 | 0 | 0 | 1/1
/homedetail/7101-wendemere-st-houston-tx-77088/buy/ | 200 | 2 | 1 | self | 0 | 0 | 0 | 1/1
/homedetail/7101-wendemere/ | 200 | 1 | 1 | check | 0 | 0 | 0 | 1/1
/improve-my-business/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/intelligence/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/privacy/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/refund-policy/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/repair-schedule/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/ai-integration/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/competitor-readiness/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/executive-briefing/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/experience-bank/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/google-business-profile-mini-audit/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/growth-brand-kit/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/growth-roadmap/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/homepage-fix-pack/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/market-positioning/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/operational-audit/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/origination-system/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/premium-brand-kit/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/realtor-gpt-growth-kit/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/realtor-gpt-starter-kit/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/referral-kit/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/sector-authority/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/social-media-quick-audit/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/starter-ai-chatbot-kit/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/starter-brand-kit/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/visibility-audit/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/web-architecture/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/services/website-quick-win-audit/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/terms/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/use-ai/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2
/use-ai/realtor-gpt/ | 200 | 1 | 1 | self | 1 | 1 | 1 | 2/2

Separate public probes: repair contained the posted marker 09/11/2026 and brand WebP; rental og:image ended in gallery/bedroom-3.webp. Custom delivery pointed to /assets/catalog/products/share-preview-thumbnail.png, HTTP 200, image/png, Content-Length 1556401. This does not establish decoding, crop, crawler cache or the displayed price.

## Reproduction

Run in an authorized Node 22 ES module context; no downloads to disk. The selectors are deliberately specific to this site's emitted syntax. Inspect anomalies against complete HTML before escalation. No guarantees beyond the addresses in that sitemap.

```js
const base='https://zyne.store';
const sitemap=await (await fetch(base+'/sitemap.xml')).text();
for (const [,url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  if(new URL(url).origin!==base) throw Error('unexpected origin');
  const r=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(15000)});
  const html=await r.text();
  const head=html.split('</head>')[0];
  const count=re=>[...head.matchAll(re)].length;
  const ld=[...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const valid=ld.filter(m=>{try{JSON.parse(m[1]);return true}catch{return false}}).length;
  console.log([url.slice(base.length),r.status,(html.match(/<h1\b/gi)||[]).length,count(/rel=["']canonical["']/gi),head.includes('href="'+url+'"')&&head.match(/<link[^>]*rel=["']canonical["'][^>]*>/i)?.[0].includes(url+'"')?'self':'check',count(/property=["']og:image["']/gi),count(/name=["']twitter:image["']/gi),+html.includes('BreadcrumbList'),valid+'/'+ld.length].join(' | '));
}
```
