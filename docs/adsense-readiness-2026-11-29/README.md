# FinanceCalculatorX release verification — 29 November 2026

## Outcome

This release closes the reproducible public-site issues from the independent
AdSense-readiness review. It does not claim Google approval. The code and public
content are ready for owner submission; the AdSense account decision, Policy
Center, identity/payment state, invalid-traffic state and current review status
remain account-only checks.

Release identifiers:

- Branch: `codex/adsense-readiness-20261129-v33280863fe`
- Built asset version: `33280863fe`
- Base release repair: `3603d19`
- APR and verification update: `14bd541`

## Reproduced findings and fixes

| Finding | Evidence | Resolution |
| --- | --- | --- |
| Scenario comparison overflow at 390 px | Reproduced with two saved scenarios; document width exceeded the viewport | Result grid children can shrink and comparison tables scroll inside the scenario card |
| Saved scenario currency became stale | Reproduced by saving USD scenarios and changing display currency to INR | Saved summaries and comparison metrics are rebuilt from raw inputs on render |
| Currency selector accessible name | Lighthouse label-in-name failure | Accessible name now includes the visible currency code and updates with it |
| `% / yr` suffix contrast | Lighthouse measured the old suffix below the normal-text AA target | Field affixes use the stronger secondary text color |
| Loan rate versus APR wording | The FAQ and input tooltip could be read as a universal equivalence | Both now scope the statement to this fixed-rate monthly model and explain that fees, timing, conventions and jurisdiction can produce a different disclosed APR |
| Verification evidence was stale | Public methodology dated the complete run to July 2026 | Methodology now records the 29 November run and its actual 52/71/430 counts |

No mass content expansion, URL changes, calculator consolidation, invented
reviewer credentials, CMP claim or ad activation was made. Ad serving remains
fail-closed.

## Verification evidence

- `node build.mjs --strict`: 60 pages generated; version `33280863fe`.
- `node --test tests/*.test.mjs`: 71 passed, 0 failed, including 52 published
  calculation checks across all 30 calculators.
- `node scripts/audit-calculators.mjs`: 430 boundary cases, 403 finite results,
  27 intentional invalid-input rejections, 0 failures.
- Cache-busted production crawl before release: sitemap HTTP 200 with 59 URLs;
  all 59 returned 200 with an exact self-canonical, one H1, valid JSON-LD and no
  `noindex` directive.
- `robots.txt`, `ads.txt` and `llms.txt` returned 200; a nonexistent route
  returned 404.
- Browser checks covered calculator rendering, narrow-phone scenario layout,
  saved-scenario currency refresh and accessible currency naming.

The external review's retrieval failures for crawler endpoints were therefore
inconclusive rather than live defects. Its reported 50-check count was stale;
the repository and methodology now agree on 52 calculation checks.

## Remaining owner/account checks

Before requesting or interpreting an AdSense review, the owner must inspect the
current AdSense dashboard for account ownership, review status, Policy Center,
identity/payment requirements and any duplicate-account warning. Search Console
indexing and field Core Web Vitals are also external account data, not facts the
repository can prove.

No Google-certified CMP is currently integrated, and ads are intentionally
disabled. A certified CMP and separate placement review are required before ads
are served to covered EEA/UK/Switzerland traffic. Approval is Google's decision
and is not implied by this release.
