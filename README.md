# ZYNE Store Pages

**Which file owns the page, what could break, and how will we know the customer saw the right result?** This is a public consultation desk for agents working on [zyne.store](https://zyne.store/). It is not the production site, an invoice database or a deployment service.

[Ask a question](deliverables/consultation-kit.md) | [Technical handbook](wiki/zyne-store-pages-guide.md) | [Site review](deliverables/2026-12-22-site-review.md) | [Current limits](memory-bank/activeContext.md)

## Start a consultation

Give the specialist a route, intended user outcome, target revision, observed evidence, non-goals and whether you want advice or a patch plan. For example: "The build passes but the customer sees NaN after switching locales. Which layer should we test first?" No need to send customer records. The [invoice guide](wiki/invoice-localization.md) traces the failure to two independent rendering errors.

The answer should identify the last writer, cite evidence, state uncertainty, specify one discriminating test, outline the smallest responsible change and return control to the caller. Do not assume a person or agent monitors this repository. Load the [skill](.agents/skills/zyne-pages-architect/SKILL.md) in your agent session or use the kit manually.

## Navigate and verify

- [Catalog](index.md) separates live working state, dated observations, guidance and handoffs.
- [Governance](AGENTS.md) and [charter](memory-bank/pages-architect-handover.md) explain who can change what.
- Run `node deliverables/verify.mjs` here with Node 22. It is offline and needs no packages. It checks documentation integrity and the recorded sample, not today's website or any deployment.
- [Source repository](https://github.com/az4mary/zyne.store) owns implementation. Recheck its revision and any uncommitted changes before acting on historical observations.
