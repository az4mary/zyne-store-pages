# Experience and discovery

[Technical sources](../raw/2026-12-22-standards.md) | [Baseline measurements](../raw/2026-12-22-route-survey.md)

## Four representations

1. **Initial HTML:** Read final response status, redirect chain, title, description, canonical, Open Graph, Twitter card and schema before executing JavaScript. The SEO layer looks for literal markers. Different quoting can duplicate a semantic tag; an incorrect existing tag can survive unchanged. Inspect content and count, not presence alone.
2. **Enhanced page:** Verify document language, reading order, state, focus, layout, currency and CTA destination after the script runs. Recheck failure with JavaScript disabled. Localized content cannot repair a crawler's previously fetched head.
3. **Discovery:** Compare intended public URL, internal links, sitemap, indexing directives, canonical target and structured data. Distinguish primary content and duplicate variants. Canonical is a signal, not a redirect. Verify each breadcrumb actually leads somewhere. Keep private data off public routes. Use reciprocal, absolute language alternates only for genuine independently accessible variants.
4. **Consumer:** Record chat platform, exact shared URL, time and crop. Confirm a real recipient-side preview when authorized. Raw tags alone do not prove display. A successful fetch from your machine does not prove platform access or cache eviction.

## Preview failure investigation

Reproduce with public-safe text only. Compare source and deployed absolute og:url, title, description and first intended og:image. Validate image URL response, redirects, actual MIME, decodability, dimensions, payload bytes and central crop for both square and wide cards. Supply image alt, width, height and type. Check the same URL in both platforms. A brand image indicates fallback or stale metadata; a blank card may reflect asset fetch, cache, client behavior or user settings. Do not assert a universal platform byte limit without current documentation.

For custom delivery, the observed PNG is square and about 1.56 MB. Test an optimized, versioned public asset on a safe staging route against a control before recommending replacement. Do not change globally shared imagery to repair one route. Never put confidential amounts, identifiers or access-bearing links into a share experiment. Keep descriptive metadata derived from the approved public model.

## Manual acceptance

| Probe | Pass observation |
| --- | --- |
| 320 CSS px, typical phone and wide desktop, 200% text and 400% browser zoom | No lost actions or page-wide sideways scrolling. A data table needing two-dimensional layout may scroll inside a clearly accessible region. Verify actual data remains reachable. |
| Keyboard only | Skip link works; menu opens, closes and restores focus; visible focus not hidden by sticky UI; no traps. |
| Screen reader and direction | Landmarks, names, heading sequence, column headers and reading order match content. Declare language and direction. Verify currency next to mixed-direction values. |
| Touch and contrast | Check WCAG 2.2 AA target size 24 by 24 CSS px or applicable exception. Measure contrast, not perceived brightness. Aim for comfortable larger primary actions. |
| Network and images | Check currentSrc, natural dimensions, decoded crop, reserved dimensions, failed image fallback and useful alt. A decorative image gets empty alt. |
| Motion and low bandwidth | Reduced motion honored, essential content does not depend on animation, controls usable before optional assets. |

Performance: identify the actual LCP candidate in a trace. Prefer early HTML discovery and avoid lazy loading that candidate. Reserve aspect ratios; inspect font swaps and late localization for shifts. Measure menu and gallery interaction latency. Assess real-user p75 separately on mobile and desktop: LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1. Lab tests diagnose; without field data label the field result unknown. No such measurements were performed in the baseline survey.

For galleries, [WAI's modal pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) calls for focus inside the opened dialog, wrapping Tab and Shift+Tab, Escape to dismiss and appropriate return focus. Test the first and last thumbnails and arrow navigation without moving focus behind the overlay. Verify the announced image matches the selected file; choose alternatives by purpose using the [WAI image decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/).
