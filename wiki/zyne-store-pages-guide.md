# ZYNE Store Pages | Field guide

Start with the caller's decision, not a generic checklist. For every case identify the URL, the last writer of the affected field, and the first layer where actual output diverges from expected output. [Intake](consultation.md) | [Source evidence](../raw/_index.md) | [Observed issues](../deliverables/2026-12-22-site-review.md)

## Which file owns this page?

[Route engineering](route-engineering.md) distinguishes Vite homepage, catalog loops, standalone templates, policies, property dispatch and error output. If the issue spans a few pages but not all, compare the modules actually imported and the order of final writes. A shared filename does not prove shared behavior.

## Does the amount survive localization?

[Invoice and localization](invoice-localization.md) separates pricing facts from currency display, date semantics, language negotiation and checkout. Prove calculations before inspecting DOM transformations; then verify both independently. Never quote a customer a sum inferred from a broken page.

## Which photo and date belong here?

[Property and repairs](property-and-repairs.md) maps schedule sources, phase dependencies, responsive variants and property-specific output. Check the record key and the selected file, not just the apparent subject in a thumbnail.

## What does the customer or crawler see?

[Experience and discovery](experience-and-discovery.md) separates HTTP, browser, assistive technology, crawler and real-user performance evidence. A valid JSON document is not proof of rich result eligibility.

## Why is the change not live?

[Release triage](release-and-triage.md) follows changed path, SHA, event, job, artifact, domain and client. Distinguish skipped jobs from cancelled runs and stale previews.

## Evidence hierarchy

Owner instructions establish intended behavior, not runtime facts. Use published HTML for crawler-visible markup, browser state for interactions, account-side confirmation for checkout configuration, and vendor documentation for platform rules. A later observation supersedes an old one only for the same scope. Never resolve conflicts through majority vote.
