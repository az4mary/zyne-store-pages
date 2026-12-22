# Release and incident triage

[Publish workflow](https://github.com/az4mary/zyne.store/blob/4b5b4c22dd4c853f61c4dc8aec4f6c1860d24141/.github/workflows/zyne-homepage-pages.yml) | [Recorded runs](../raw/2026-12-22-code-review.md)

## State machine

Worktree -> commit -> remote ref -> eligible event -> run -> build -> upload -> deploy -> live HTTP -> rendered customer experience. Report the highest step proven and the next missing observation. Never conflate a successful push to this handbook with a site deployment.

From an authorized **site** checkout, proposed read-only checks:

```powershell
git status --short --branch
git log -1 --oneline
git show --stat HEAD
git ls-remote origin refs/heads/main
gh run list --workflow zyne-homepage-pages.yml --limit 10 --json databaseId,event,headSha,status,conclusion
```

Use the actual before and after SHAs to inspect a multi-commit push. Inspect the workflow at that revision, not just the current file. Run `gh run view RUN_ID --json headSha,jobs,conclusion` with the specific ID; use `gh run view RUN_ID --log-failed` for failed steps and redact logs before sharing.

| Symptom | Next discriminating test |
| --- | --- |
| No run | Did the commit reach main in the site repository? Compare changed paths with on.push.paths. Project src, scripts, public, index.html, package.json, root lockfile, legal assets and selected root routes qualify. Maintenance Markdown alone does not. Check event and ref before considering an authorized dispatch. |
| Run cancelled | Publish concurrency cancels older in-progress runs. Find the replacement SHA and its outcome. |
| PR only fails | Compare validation workflow, strict asset policy and cache dependency path with tracked lockfiles. Reviewed PR path points inside project; publish uses root lockfile. Confirm with the first failing log, not inference. |
| Build fails | Start with the first failing step and exact source version. Separate environment/cache, catalog, PRD, render, literal validator and artifact guard. Do not suppress the assertion merely because it blocks release. |
| Build passes, deploy fails | Check artifact path, environment protection, Pages configuration, permissions and deployment job. No rerun or settings changes without authorization. |
| Deploy passes, old page | Compare expected unique marker, final uploaded artifact, domain response, canonical route and browser cache. Separate an asset cache from stale HTML. |
| HTML correct, user sees wrong data | Inspect enhancement script, locale, execution order, CSS and actual device. Compare initial HTML and final DOM. |

## Candidate validation

In a clean authorized checkout with existing dependencies and Node 22, run from projects/zyne-homepage. These are proposed site checks, not checks run by this handbook.

```powershell
npm run build
npm run validate:routes
rg -n 'canonical|og:image|twitter:image|BreadcrumbList' dist/homedetail dist/repair-schedule/index.html dist/delivery/custom/index.html
rg -n 'repair-schedule|homedetail|delivery/custom' dist/sitemap.xml
Get-Content dist/CNAME
```

Inspect output **after postbuild**. Re-running validators is necessary but not sufficient: verify known gaps against final HTML. Validate CTA order and homepage markers at workflow lines 59-83. Review strict catalog checks separately when applicable; the package's POSIX assignment syntax is not portable to every Windows shell. Do not install anything without authority. Manual capture workflows may commit and push; do not use them as passive checks.

## Release or reverse

Record exact candidate SHA, intended paths, controls, artifacts, reviewer, approval, rollback point and stop conditions. Stop for wrong payment, privacy risk, missing essential content or unexplained broad changes. If an authorized release regresses, ask the release owner to revert the isolated change through normal review, not rewrite history. Verify the rollback's own run and the affected live pages. An old build may contain stale pricing: reapprove business data before reuse.

## Fixture tests for a proposed release change

Use isolated fixtures, never alter a live property to manufacture a failure. A valid rental fixture passes. Remove one required tag, inject a second canonical, substitute the site root, or return HTML for an image: each invalid fixture must fail for the right reason. Reordering unrelated gallery files must not change an approved lead image. The generator should fail clearly on unknown template keys.

Compare branch/path filters, tracked dependency file, PR and publish cache paths. Check a docs-only diff and a root-lockfile-only diff against both workflows. A skipped required check can remain pending; see [GitHub skip behavior](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs). A broader required workflow with narrowly conditional steps costs more but can avoid ambiguous skipped status. Verify the release SHA, not a green check from another commit.
