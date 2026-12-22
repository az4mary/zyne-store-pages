# Portable AI consultation kit

Paste this into the consulting agent's session, not into public issues with private data. Replace only known fields; mark the rest unknown.

```text
Consultation for ZYNE pages
Decision needed and deadline:
Customer outcome / actual failure:
URL or route family / environment / source SHA:
Smallest reproduction / expected vs observed / known good control:
Evidence (sanitized) / last change / run ID if relevant:
Device, viewport, language order, time zone, JS state:
Public vs protected data / business owner:
Allowed scope and exclusions / advice, review or implementation:
Acceptance criterion / rollback authority:
Ask only material missing questions. Do not change production.
```

## Reply contract

```text
Decision: HOLD | NEED EVIDENCE | RECOMMEND | VERIFIED (scope)
Impact and affected routes:
Facts (historical, caller-reported, observed; layer, revision, citation):
Leading explanation / competing explanation:
One deciding test / if true / if false:
Smallest change boundary / exclusions:
Acceptance (positive, negative and unaffected controls):
Reversal and escalation trigger:
Unverified items / next owner / next action:
Return artifact / review deadline or trigger / who lifts hold and on what evidence:
```

## Worked cases

**A. "Ship a new subdirectory; reuse the brand."** NEED EVIDENCE. Is this a catalog offering or editorial content? For catalog reuse the data loop; for editorial use isolated content, scoped style, template and router entry. Confirm discoverability before adding a nav item. Check final HTML, deep refresh, keyboard navigation and one existing dedicated route. Return to implementing agent. [Trace](../wiki/route-engineering.md)

**B. "Only Arabic shows NaN."** HOLD price assurance. Compare JS-off summary values with JS-on English and Arabic; a formatted string reparse predicts failure in both. If English succeeds, inspect the actual revision, localized labels and currency assignment before narrowing scope. Confirm exact amount and charge independently; do not use a real payment. Revert the isolated formatter if it regresses the control and maintain the hold until amounts reconcile. [Trace](../wiki/invoice-localization.md)

**C. "The schedule commit did not deploy."** NEED EVIDENCE. Request the changed paths and SHA. If Markdown alone changed, neither the route data nor the publish path necessarily changed. If project source changed on main, find that run and inspect the final posted marker. Do not dispatch a workflow just to republish unchanged HTML. [Trace](../wiki/release-and-triage.md)

**D. "Use a new image everywhere to fix a missing card."** RECOMMEND a route-local probe first. Compare raw head, HTTP image response and client preview with one control page. If property-only after build, compare postbuild; if the asset and head are correct, investigate client fetch and cache. A global replacement exceeds the evidence. [Trace](../wiki/experience-and-discovery.md)
