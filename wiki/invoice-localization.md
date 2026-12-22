# Invoice and localization

[Implementation](https://github.com/az4mary/zyne.store/blob/4b5b4c22dd4c853f61c4dc8aec4f6c1860d24141/projects/zyne-homepage/scripts/templates/template-custom-delivery.mjs) | [Evidence](../raw/2026-12-22-code-review.md)

## Understand the customer promise

/delivery/ is a collection. /delivery/custom/ is one statically generated document. src/data/custom-delivery-content.js supplies dates, rows, exchange rate, share asset and Stan URL. No customer-specific lookup or amount binding occurs in these links. A change to this route changes the document available to **every** holder of that URL. Read-only presentation neither isolates customers nor prevents copying. The route appeared in the [public sitemap](../raw/2026-12-22-route-survey.md).

Question before advising: public example, one reusable public quote, or private durable invoice? For private billing stop static publication and ask for an approved protected, access-controlled invoice source with revocation and an authoritative checkout mapping. Keep identifiers and amounts out of public metadata, analytics, query strings and Git history unless intentionally public and approved. Confirm hosting suitability with the owner. Never initiate payment to test a link.

## Isolate a pricing failure

1. Compute from numeric duration and hourly rate, not the visible clock labels. For a synthetic check: 30 minutes at 80 SAR/hour plus 45 at 100 yields 115 SAR. At an illustrative 3.75 SAR per USD, the estimate is 30.67 USD. Confirm unit direction, precision and whether rows or grand total are rounded. Reconcile row sums and ask how overnight intervals, breaks and fees are represented.
2. At template lines 118-127 both summary fields render the dollar-prefixed estimate. The primary amount should instead be the base total. At lines 160-164 the script converts formatted text back to numbers. `Number("$30.67")` is NaN. A summary outside a table cell is classified as USD; so is the exchange-rate field. Fixing only one error leaves the other.
3. Compare numeric model, source HTML, post-script DOM and clipboard text separately. Global string search is inadequate: a literal base amount in head metadata can satisfy a validator while the visible value is wrong. Assert within the summary, each row and rate line. Repeat after a locale change to catch a second parsing pass.
4. Proposed contract: validated integer minor units or explicit decimal precision; positive finite conversion rate; explicit per-field kind (money, ratio, duration, calendar date); stable currency codes; render localized strings from the model each time. Avoid parsing punctuation, labels or inferred table ancestry. When inputs fail, withhold payment and present a localized recovery path rather than a guessed zero.
5. Confirm all three CTAs use the owner-approved destination and that the merchant has reconciled charge currency and amount. A URL without an invoice ID or amount does not prove what the processor will charge. Keep approximate display distinct from settlement.

## Language is not currency

src/data/localization-settings.mjs defines en, ar, es and fr, English fallback and Arabic RTL. src/data/custom-delivery-locales.js supplies page messages. The inline script reads the first browser preference and uses aliases. src/lib/localization.mjs existing elsewhere does not make every template inherit its behavior.

Recommended negotiation: canonicalize valid browser preferences in order, try exact supported locale then base language, then explicit fallback. Handle invalid tags without throwing. Keep content language, regional formatting, direction, accounting currency and time zone separate. Fix literal strings in accessible names, skip links, durations, help notes, empty/error states, metadata and shared shell according to scope. Use complete translated phrases with placeholders, plural-sensitive units and language review. Check key parity and missing translations; no claim of universal automatic translation.

Use Intl.NumberFormat with the transaction currency. Preserve native part ordering, grouping, spacing, sign and bidi marks. Use formatToParts when separate styling is necessary. Test glyph support on real devices: a missing riyal mark needs a legible SAR fallback, not a second currency or a doubled label. Isolate mixed-direction fragments and keep each monetary token together without clipping adjacent labels. A locale switch never converts a debt.

The template formats a hardcoded UTC instant for only the first matching date. Model a delivery day as a calendar date. Format with matching explicit UTC construction and UTC display, or an equivalent calendar-only strategy; update **all** nodes from the same data. Use the agreed local zone for actual timestamps. Test in America/Chicago and Asia/Riyadh.

## Acceptance matrix

| Case | Required evidence |
| --- | --- |
| No JS then JS enabled | Distinct base and estimate, finite rows, sensible ratio, no duplicate symbol, stable values after rerender |
| es-MX, fr-CA, en-US, ar-SA | Translated actions, labels, notes, units, assistive names, correct dates, direction and alignment |
| de-DE then es as second preference | Document current fallback separately from proposed preference negotiation |
| Narrow viewport and long strings | Bill visible early, each amount stays legible, rows accessible, focus reaches checkout, no horizontal page overflow |
| Zero rate, negative duration, missing translation, stale quote | Defined failure or fallback, no unsupported checkout claim |
| Share preview | Public-safe initial metadata matches intended document, no private bill leakage |

See [standards](../raw/2026-12-22-standards.md). This is diagnosis and proposed acceptance, not a production fix.

## Resolve disagreement between site and merchant

[Stan describes adaptive pricing](https://help.stan.store/article/457-adaptive-pricing-local-currency) where a local option may be offered alongside the store currency. Do not demand byte-identical formatted amounts across currencies. Compare original product and store currency first, then the customer's selected option, conversion terms and rounding. Ask for redacted merchant confirmation; neither the account configuration nor a specific transaction was inspected. A fixed display rate must not be promised as the checkout rate.

A proposed common module should resolve message keys and format typed values identically during initial generation and client updates. Avoid copying a second implementation into every inline script. Test a 20-cycle language round trip, a blank key, one invalid date, one fractional row, a zero rate and unchanged behavior on another route. Do not replace Number with parseFloat: a prefix parse can silently accept a partial amount. [ECMA-402](https://tc39.es/ecma402/) concerns internationalization, not invoice arithmetic.
