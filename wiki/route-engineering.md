# Route engineering

Anchor: [project files at the reviewed revision](https://github.com/az4mary/zyne.store/tree/4b5b4c22dd4c853f61c4dc8aec4f6c1860d24141/projects/zyne-homepage). Paths below are relative to projects/zyne-homepage. Root generated copies are not the Pages artifact.

## Choose the writer

| Target | Trace to inspect | Common mistake |
| --- | --- | --- |
| / | index.html, src/main.js, src/render.js:69,115, src/render-prd-1-2a.js:34-51, scripts/prerender.mjs | Editing a string used as a replacement anchor; assuming the footer survives legal processing |
| /services/ or /services/{slug}/ | src/data/products.js; scripts/generate-routes.mjs:207-251,315-317 | Duplicating a whole template for a data change |
| Growth paths, /intelligence/, /delivery/, /use-ai/realtor-gpt/ | products.js category/family IDs; generate-routes.mjs:132-206,257-288 | Counting repeated references as distinct products or losing the filtered collection |
| /delivery/custom/ and /repair-schedule/ | scripts/templates/template-{name}.mjs, src/data/{name}-content.js, src/styles/{name}.css and route registration at 290-292 | Assuming a catalog loop supplies the invoice or Markdown renders itself |
| /privacy/, /terms/, /refund-policy/, /cookie-policy/ | scripts/generate-legal-layer.mjs:19-64,177-188 | Changing a preliminary document that is overwritten |
| /homedetail/{id}/ and buy child | src/data/properties.mjs, scripts/generate-property-route.mjs and generate-buy-route.mjs | Confusing separate IDs, template keys or generator order |
| /404.html | scripts/generate-routes.mjs:319-324 | Expecting the index-only SEO scan to process it |

Growth paths: /grow-my-visibility/, /build-my-brand/, /improve-my-business/, /use-ai/, /convert-more-clients/. For catalog changes check slug collisions, ID membership, canonical assets, pricing, related products, category links, comparison views and CTA events. Live status **and** a configured Stan URL gate checkout. Test one inactive item as a negative control; do not turn it on to exercise the control.

## Build ownership

Normal npm lifecycle: prebuild validates PRD 1.2a. Build validates catalog and PRD 1.1, runs Vite, prerenders home, writes routes, normalizes legal content and footers, writes properties and buy, injects SEO, validates route/legal/SEO. Postbuild then writes properties and buy again. See [source arbitration](../raw/2026-12-22-code-review.md). Vite development alone is not equivalent.

Footer issue: compare source renderer, post-prerender HTML, post-legal output and browser DOM. A difference after legal processing points to the replacement layer. An issue only after script execution implicates client behavior. Check the homepage separately from generated routes and later property writers.

## Add a bespoke page

1. Confirm route spelling, trailing slash, public visibility, approved copy, primary action, parent discovery link and exclusion scope. Check existing generated paths for collisions. Private information cannot be made private by omitting a navigation link.
2. Follow project README from line 169. Put changeable copy, image IDs, localized values and SEO facts in data. Keep layout in a dedicated template and scoped CSS in its own file. Use the existing family renderer if that eliminates a duplicate.
3. Import shared header, footer, favicons, shell styles and menu behavior from scripts/global-header-footer.mjs. src/styles/main.css is a design reference and homepage import; both current bespoke pages inline shell and local CSS. Verify generated styles before proposing a global patch.
4. Escape text and attributes for their context; validate external destinations, serialize structured data safely and prevent script terminators in embedded payloads. Do not turn untrusted translations into HTML. Include semantic landmarks, skip target, meaningful title, one intended H1, canonical, description, relevant schema and purposeful image.
5. Register the renderer with `writeRoute("example", renderExample())` in scripts/generate-routes.mjs. This illustrative route writes dist/example/index.html. Use root-relative assets for nested paths. Add intended links, SEO map entry if warranted, and explicit route assertions. Preserve meaningful content without client execution.
6. Inspect final output after **all** scripts. Verify direct refresh, nested assets, menu, footer, metadata, links and browser state. Compare at least one control per shared family. Follow [release](release-and-triage.md).

Decision example: a page-only button label belongs in localized route data, not the shared navigation. A global footer link belongs at the effective footer writer and needs homepage, dedicated, legal and property controls. If the caller authorized only one page, stop before broadening scope.
