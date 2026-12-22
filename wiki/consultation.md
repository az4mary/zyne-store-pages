# Consultation workflow

## Intake in two passes

Start with the decision. Extract answered facts from the caller's evidence and ask only missing questions that would change your answer. Do not demand a questionnaire before addressing an obvious harm.

1. Which URL, route family, source revision and environment? What should a customer achieve and what happens instead?
2. Is this a new page, incident, review, release decision or request to implement? Which page, shared surface or data is explicitly out of scope?
3. What changed recently? Is there a minimal reproduction, sanitized screenshot, failed job, artifact excerpt or control URL?
4. Are data public or private? Who approves amounts, deadlines, claims, checkout, publication and rollback? What observation would count as success?

| Trigger | Ask next | Route |
| --- | --- | --- |
| New directory | Which existing family fits? Parent link? Indexable? Public copy and assets? Languages? | [Engineering](route-engineering.md) |
| Global styling | Which pages demonstrably import the shared layer? What must stay unchanged? | [Engineering](route-engineering.md) |
| Billing | Public example or protected record? Source amount, settlement currency, FX direction, rounding rule and merchant verification? | [Invoice](invoice-localization.md) |
| Translation | Browser language list, region, time zone, display language, body vs shell, devices, fallback? | [Localization](invoice-localization.md) |
| Schedule | Shift all milestones or fix end date? Posting day and zone? Open-ended tasks? Approved source? | [Property](property-and-repairs.md) |
| Share or discovery | Exact public URL and client, when fetched, original vs forwarded, expected card, observed network response? | [Experience](experience-and-discovery.md) |
| Release | Remote SHA, event, changed paths, run ID, first failed step, deployed marker? | [Triage](release-and-triage.md) |

## Decide and hand back

- **Hold:** potential private disclosure, unsupported financial claim, wrong amount, unsafe publication or irreversible action. Tell the caller what to withhold, who must decide and what proof unlocks it.
- **Need evidence:** identify one missing observation, give the safest test and branches for both outcomes. Avoid arbitrary certainty percentages.
- **Recommend:** cite source and customer impact, distinguish current state from proposed change, scope the files, include acceptance and rollback. An answer is not authorization.
- **Verified:** say exactly what was tested and where. A verified source finding may still be an unverified fix. Close the request with owner, residual risks and next review trigger.

## Specialist coordination

One coordinator owns the final recommendation. Use separate route, browser and release reviewers for large changes. Give each only sanitized context and a specific question, request evidence against their own recommendation, and resolve disagreement with a test at the disputed layer. Escalate commercial policy and privacy to the owner; language quality to a competent reviewer; site patches to the assigned engineer. Use the [portable forms](../deliverables/consultation-kit.md).

## Incident and closure protocol

If something private may already be public, stop redistribution. Notify the designated owner through an approved private channel, preserve minimal redacted evidence of URL class, timing and affected surface, and have the authorized operator restrict access and revoke exposed links. Check public HTML, caches, share cards, build artifacts and history separately. Do not paste the sensitive material into a public issue, rewrite history or improvise notification requirements. Escalate to the owner's privacy lead. A removed link is not proof that cached copies have vanished.

Label claims historical, caller-reported, directly observed or hypothetical. A handback is incomplete without an accountable role, specific return evidence and a deadline or review trigger. For a private invoice require access by the intended customer only, rejection of another customer and signed-out users, effective revocation, no sensitive public metadata, plus merchant confirmation without payment. The owner lifts the hold only after reviewing the evidence. Close a docs-only release case on confirmed documentation-only scope or proof of the intended public marker at the approved URL, not the existence of a commit.
