# Property and repair operations

## Keep the records separate

The rental record uses 7101-wendemere-st-houston-tx-77088, the investment record uses 7101-wendemere, and the buy page is a child of the longer slug. Confirm actual route and role first. Do not transfer prices, status, assumptions or calls to action among them. Owner confirmation is necessary for factual changes.

src/data/properties.mjs maps template keys and media; scripts/generate-property-route.mjs handles directory reads and dispatch. A new or misspelled key can write an empty result. A failed directory read may only warn. Validate the key, nonempty final HTML, expected schema and actual media requests. The buy route uses its own generator. The [live survey](../raw/2026-12-22-route-survey.md) recorded two H1 matches on buy; inspect visibility and accessibility before calling this a user-visible duplicate.

The rental preview uses a sorted position, not a durable exterior identifier. Compare the selected image with the intended caption. A new filename can reorder the array. Prefer explicit image IDs with named fallback, check aspect ratio and alt, and verify the metadata after postbuild. The investment template falls back to the root canonical when the record omits a canonical. Review intended identity rather than automatically treating distinct offers as duplicates.

## Shift a repair schedule

Editorial record: [maintenance Markdown](https://github.com/az4mary/zyne.store/blob/4b5b4c22dd4c853f61c4dc8aec4f6c1860d24141/docs/property-management/maintenance/repair-schedule.md). The old docs/property path is obsolete. This Markdown is not an input to the route generator.

| Phase | Baseline at review | Image under 7101-wendemere-st |
| --- | --- | --- |
| Hero | Posted 09/11/2026 | front.webp |
| 1 Safety | Sep-Oct 2026 | living-room.webp |
| 2 Structure | Nov 2026-May 2027 | back-yard.webp |
| 3 Interior | Jun-Dec 2027 | kitchen.webp |
| 4 Exterior | Jan 2028-Jun 2029 | front-yard.webp |
| 5 Final | Jul-Aug 2029 | front-yard-mailbox-carport.png |

Confirm whether the request shifts the plan, changes duration, or locks a deadline. For a shift use a month index (12 times year plus zero-based month). Add the same delta to each dependent start and end, then convert back. Preserve inclusive spans and any intentional overlap. The baseline phase lengths are 2, 7, 7, 18 and 2 months, 36 total. A plus-one-month test ends September 2029, not August. Quarterly pest control starts with phase one and remains ongoing. Posting date is an independent editorial event, not a shifted milestone.

Reconcile all task rows and subordinate dates in Markdown; compare descriptions, eyebrow, timeframes and notes in src/data/repair-schedule-content.js; check the independent span heading in scripts/templates/template-repair-schedule.mjs:86; review scripts/validate-generated-routes.mjs:123-144 and final metadata. Do not weaken a validator merely to make a stale fixture pass.

## Test responsive media

The repair picture helper selects thumbnails-mobile through 700 CSS px, thumbnails through 1100, then gallery. All six names have three tracked variants. Test 390, 700, 701, 1100, 1101 and 1440 px. Reload after each resize, inspect currentSrc, successful decode and focal crop. Check the mailbox and carport remain visible and distinguishable from phase four. Keep the PNG extension and user crop. Confirm alt describes the selected image, not an unrelated proposed repair. Review whether the hero is actually the LCP element before changing lazy-loading policy.

## Discriminate property bugs

The [generator experiment](../raw/2026-12-22-code-review.md) recovered all three social and breadcrumb sets after SEO, then lost injected values on the second write. A metadata-only fix before postbuild will not persist. Prefer a single generator pass before the SEO layer and a final artifact check. If the second pass is required for another consumer, document why and finalize metadata after the last writer. Separately supply the intended investment canonical. Neither action authorizes changing offers.

The buy generator contains separate mobile and desktop shells. Probe 767/768 px, visible heading and landmark count, keyboard focus recovery after Esc, arrow navigation, gallery opener and scroll restoration. Verify the mobile controls do not clip at 320 px and check that placeholder sections are intentional. The generated buy listing had nine photos, while the rental generator found ten; do not copy a count across routes.
