# Site review | 2026-12-22

Scope: public initial HTML for all 41 sitemap addresses, three independent code reviews, GitHub workflow history and platform documents. No production changes. See [measurements](../raw/2026-12-22-route-survey.md), [implementation](../raw/2026-12-22-code-review.md) and [sources](../raw/2026-12-22-standards.md).

## Decisions in priority order

1. **Hold private invoice use pending owner review.** The custom route is in the public sitemap. This proves discoverability, not disclosure of any particular person's data. Use protected access for private bills. Review [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) before expanding transactional use. External checkout is not by itself evidence of hosting eligibility.
2. **Hold price assurance.** A simulated-node reproduction and source inspection support two defects: duplicated USD estimate in initial summary and parsing symbols as numbers. Require independent assertions for base amount, estimate, rates, dates and all payment destinations before and after client localization. Merchant-side charge not verified.
3. **Inspect the last writer.** 41/41 URLs returned 200; one investment canonical targets the homepage. Two property documents lacked og:image, all three lacked Twitter image and breadcrumb markers, and buy contained two H1 matches. Compare the same files immediately before and after postbuild. Require one intended page identity per distinct route and accessible heading review. An isolated run of the actual generators reproduced loss of injected tags in the final pass. The root canonical preceded that loss and requires a separate fix.
4. **Treat chat preview as a separate test.** Custom preview PNG was reachable; actual chat rendering, image cropping and freshness are unknown. Rental selected a bedroom by filename order. Verify intended subject before changing any assets.
5. **Preserve the schedule dependency chain.** Five contiguous phases cover 36 months, with ongoing pest control separate. Verify editorial and rendered dates together. No change requested to this baseline.

## Limitations

HTTP checks cannot establish actual search indexing, viewport behavior, JavaScript execution, field performance or checkout. Valid JSON is not necessarily correct schema. The survey did not cover unlisted routes, customer accounts or payment processing. Historical run success does not establish present user experience. Findings are triage inputs, not authorization to modify the store.
